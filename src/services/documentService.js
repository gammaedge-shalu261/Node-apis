const crypto = require("crypto");

const documents = new Map();

function generateDocumentId() {
  return crypto.randomBytes(16).toString("hex");
}

function createPendingDocument({
  sessionId,
  businessUnit,
  platform,
  category,
  fileRole,
  filename,
  s3Key,
  contentType,
}) {
  const documentId = generateDocumentId();
  const document = {
    document_id: documentId,
    session_id: sessionId,
    business_unit: businessUnit,
    platform: platform,
    category: category,
    file_role: fileRole,
    filename,
    s3_key: s3Key,
    content_type: contentType,
    status: "pending",
    file_type: null,
    created_at: new Date().toISOString(),
  };

  documents.set(documentId, document);
  return document;
}

function getDocument(documentId) {
  return documents.get(documentId) || null;
}

function confirmDocument(documentId, fileType) {
  const document = documents.get(documentId);
  if (!document) return null;

  document.status = "completed";
  document.file_type = fileType;
  document.confirmed_at = new Date().toISOString();
  return document;
}

function getCompletedDocumentsBySession(sessionId, fileType) {
  return Array.from(documents.values()).filter(
    (doc) =>
      doc.session_id === sessionId &&
      doc.status === "completed" &&
      (!fileType || doc.file_type === fileType)
  );
}

module.exports = {
  createPendingDocument,
  getDocument,
  confirmDocument,
  getCompletedDocumentsBySession,
};
