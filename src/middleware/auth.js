function requireBearerAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ detail: "Authorization header is required" });
  }

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({ detail: "Invalid authorization header format. Expected: Bearer <token>" });
  }

  const token = parts[1].trim();
  if (!token) {
    return res.status(401).json({ detail: "Bearer token is required" });
  }

  next();
}

module.exports = { requireBearerAuth };
