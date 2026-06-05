function notFoundHandler(req, res) {
  res.status(404).json({ detail: `Not Found: ${req.method} ${req.path}` });
}

function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(err.status || 500).json({
    detail: err.message || "Internal server error",
  });
}

module.exports = { notFoundHandler, errorHandler };
