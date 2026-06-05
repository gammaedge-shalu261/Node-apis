const express = require("express");
const { requireBearerAuth } = require("../middleware/auth");
const { validateSession } = require("../middleware/validateSession");
const { validateHierarchy } = require("../utils/validateHierarchy");
const {
  isValidFileRole,
  isValidFilename,
  getContentType,
  ALLOWED_FILE_ROLES,
} = require("../data/fileRoles");
const { createPendingDocument } = require("../services/documentService");
const config = require("../config");

const router = express.Router();

function buildS3Key(sessionId, bu, plat, cat, fileRole, filename) {
  return `sessions/${sessionId}/${bu}/${plat}/${cat}/${fileRole}/${filename}`;
}

function buildPresignedUrl(s3Key, contentType) {
  const encodedKey = s3Key.split("/").map(encodeURIComponent).join("/");
  const baseUrl = `https://${config.s3.bucket}.s3.amazonaws.com/${encodedKey}`;
  const params = new URLSearchParams({
    "X-Amz-Algorithm": "AWS4-HMAC-SHA256",
    "X-Amz-Credential": `MOCK/20260604/${config.s3.region}/s3/aws4_request`,
    "X-Amz-Date": new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z",
    "X-Amz-Expires": "3600",
    "X-Amz-SignedHeaders": "content-type;host",
    "X-Amz-Signature": "mock-signature-for-poc",
  });

  return `${baseUrl}?${params.toString()}&content-type=${encodeURIComponent(contentType)}`;
}

router.post("/upload_file", requireBearerAuth, validateSession, (req, res) => {
  const hierarchy = validateHierarchy(req, res);
  if (!hierarchy) return;

  const { file_role, filename } = req.query;

  if (!file_role || !file_role.trim()) {
    return res.status(400).json({ detail: "file_role is required" });
  }

  if (!filename || !filename.trim()) {
    return res.status(400).json({ detail: "filename is required" });
  }

  const role = file_role.trim();
  const file = filename.trim();

  if (!isValidFileRole(role)) {
    return res.status(400).json({
      detail: `file_role must be one of: ${ALLOWED_FILE_ROLES.join(", ")}`,
    });
  }

  if (!isValidFilename(file)) {
    return res.status(400).json({
      detail: "filename must have a valid extension (.xlsx, .xls, .csv, .json)",
    });
  }

  const { bu, plat, cat } = hierarchy;
  const contentType = getContentType(file);
  const s3Key = buildS3Key(req.session.session_id, bu, plat, cat, role, file);

  const document = createPendingDocument({
    sessionId: req.session.session_id,
    businessUnit: bu,
    platform: plat,
    category: cat,
    fileRole: role,
    filename: file,
    s3Key,
    contentType,
  });

  res.json({
    status: "success",
    session_id: req.session.session_id,
    presigned_url: buildPresignedUrl(s3Key, contentType),
    s3_key: s3Key,
    document_id: document.document_id,
    content_type: contentType,
    message:
      "PUT the file bytes to presigned_url with the Content-Type header shown above. Then call /confirm_upload with document_id.",
  });
});

module.exports = router;
