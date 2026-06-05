const express = require("express");
const { requireBearerAuth } = require("../middleware/auth");
const { validateSession } = require("../middleware/validateSession");
const { getDocument, confirmDocument } = require("../services/documentService");
const { ALLOWED_FILE_TYPES, isValidFileType } = require("../data/fileTypes");
const { getExpectedFileType } = require("../data/fileRoles");

const router = express.Router();

const DOCUMENT_ID_REGEX = /^[0-9a-f]{32}$/i;

router.post("/confirm_upload", requireBearerAuth, validateSession, (req, res) => {
  const { document_id, file_type } = req.query;

  if (!document_id || !document_id.trim()) {
    return res.status(400).json({ detail: "document_id is required" });
  }

  if (!DOCUMENT_ID_REGEX.test(document_id.trim())) {
    return res.status(400).json({
      detail: "document_id must be a 32-character hexadecimal string",
    });
  }

  if (!file_type || !file_type.trim()) {
    return res.status(400).json({ detail: "file_type is required" });
  }

  const type = file_type.trim().toUpperCase();

  if (!isValidFileType(type)) {
    return res.status(400).json({
      detail: `file_type must be one of: ${ALLOWED_FILE_TYPES.join(", ")}`,
    });
  }

  const document = getDocument(document_id.trim());

  if (!document) {
    return res.status(404).json({
      detail: `Document not found for document_id='${document_id.trim()}'. Call /upload_file first and use the document_id from that response. Documents are stored in memory and are lost on server restart.`,
    });
  }

  if (document.session_id !== req.session.session_id) {
    return res.status(400).json({
      detail: `document_id='${document_id.trim()}' does not belong to session_id='${req.session.session_id}'`,
    });
  }

  if (document.status === "completed") {
    return res.status(400).json({
      detail: `Upload already confirmed for document_id='${document_id.trim()}'`,
    });
  }

  const expectedType = getExpectedFileType(document.file_role);
  if (expectedType && type !== expectedType) {
    return res.status(400).json({
      detail: `file_type must be '${expectedType}' for file_role='${document.file_role}'. Use file_type=INPUT_FILE when uploading input files (required for /execute_transformation).`,
    });
  }

  const confirmed = confirmDocument(document_id.trim(), type);

  res.json({
    status: "success",
    session_id: req.session.session_id,
    document_id: confirmed.document_id,
    file_type: confirmed.file_type,
    s3_key: confirmed.s3_key,
    filename: confirmed.filename,
    message: "Upload confirmed successfully.",
  });
});

module.exports = router;
