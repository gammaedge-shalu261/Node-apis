const crypto = require("crypto");
const express = require("express");
const { requireBearerAuth } = require("../middleware/auth");
const { validateSession } = require("../middleware/validateSession");
const { validateHierarchy } = require("../utils/validateHierarchy");
const {
  getDocument,
  getCompletedDocumentsBySession,
} = require("../services/documentService");
const { getConfiguration } = require("../data/configurations");

const router = express.Router();

const DOCUMENT_ID_REGEX = /^[0-9a-f]{32}$/i;

router.post(
  "/execute_transformation",
  requireBearerAuth,
  validateSession,
  (req, res) => {
    const hierarchy = validateHierarchy(req, res);
    if (!hierarchy) return;

    const { document_id } = req.query;

    if (!document_id || !document_id.trim()) {
      return res.status(400).json({ detail: "document_id is required" });
    }

    if (!DOCUMENT_ID_REGEX.test(document_id.trim())) {
      return res.status(400).json({
        detail: "document_id must be a 32-character hexadecimal string",
      });
    }

    const { bu, plat, cat } = hierarchy;
    const sessionId = req.session.session_id;
    const docId = document_id.trim();

    const inputFiles = getCompletedDocumentsBySession(sessionId, "INPUT_FILE");
    if (inputFiles.length === 0) {
      const allCompleted = getCompletedDocumentsBySession(sessionId);
      if (allCompleted.length > 0) {
        const types = [...new Set(allCompleted.map((d) => d.file_type))].join(", ");
        return res.status(400).json({
          detail: `No completed INPUT_FILE found for session_id='${sessionId}'. Found file_type(s): [${types}]. Re-upload and confirm with file_type=INPUT_FILE (not OUTPUT_REF).`,
        });
      }
      return res.status(400).json({
        detail: `No completed INPUT_FILE found for session_id='${sessionId}'. Upload via /upload_file and confirm via /confirm_upload with file_type=INPUT_FILE. Use the same session_id throughout — do not call /fetch_bu again.`,
      });
    }

    const document = getDocument(docId);
    if (!document) {
      return res.status(404).json({
        detail: `Document not found for document_id='${docId}'`,
      });
    }

    if (document.session_id !== sessionId) {
      return res.status(400).json({
        detail: `document_id='${docId}' does not belong to session_id='${sessionId}'`,
      });
    }

    if (document.status !== "completed") {
      return res.status(400).json({
        detail: `Document '${docId}' is not confirmed. Call /confirm_upload first.`,
      });
    }

    if (document.file_type !== "INPUT_FILE") {
      return res.status(400).json({
        detail: `document_id='${docId}' must be a confirmed INPUT_FILE`,
      });
    }

    if (
      document.business_unit !== bu ||
      document.platform !== plat ||
      document.category !== cat
    ) {
      return res.status(400).json({
        detail: `document_id='${docId}' was uploaded with business_unit='${document.business_unit}', platform='${document.platform}', category='${document.category}'. Use the same values in /execute_transformation (you sent business_unit='${bu}', platform='${plat}', category='${cat}').`,
      });
    }

    const config = getConfiguration(bu, plat, cat);
    if (!config) {
      return res.status(404).json({
        detail: `No configuration found for business_unit='${bu}', platform='${plat}', category='${cat}', session_id='${sessionId}'. Run detect_transformation first or provide current_yaml.`,
      });
    }

    const outputDocumentId = crypto.randomBytes(16).toString("hex");

    res.json({
      status: "success",
      session_id: sessionId,
      user_id: req.session.user_id,
      user_name: req.session.user_name,
      business_unit: bu,
      platform: plat,
      category: cat,
      document_id: docId,
      output_document_id: outputDocumentId,
      message: "Transformation executed successfully.",
    });
  }
);

module.exports = router;
