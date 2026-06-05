const { getSession } = require("../services/sessionService");

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function validateSession(req, res, next) {
  const { session_id } = req.query;

  if (!session_id || !session_id.trim()) {
    return res.status(400).json({ detail: "session_id is required" });
  }

  if (!UUID_REGEX.test(session_id.trim())) {
    return res.status(400).json({ detail: "session_id must be a valid UUID" });
  }

  const session = getSession(session_id.trim());
  if (!session) {
    return res.status(404).json({
      detail: `Invalid or expired session_id='${session_id.trim()}'`,
    });
  }

  req.session = session;
  next();
}

module.exports = { validateSession };
