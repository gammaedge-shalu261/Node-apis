const { v4: uuidv4 } = require("uuid");

const sessions = new Map();

function createSession(userId, userName) {
  const sessionId = uuidv4();
  const session = {
    session_id: sessionId,
    user_id: userId,
    user_name: userName,
    created_at: new Date().toISOString(),
  };

  sessions.set(sessionId, session);
  return session;
}

function getSession(sessionId) {
  return sessions.get(sessionId) || null;
}

module.exports = { createSession, getSession };
