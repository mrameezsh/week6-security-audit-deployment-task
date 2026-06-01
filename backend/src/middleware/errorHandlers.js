function notFoundHandler(req, res) {
  return res.status(404).json({
    success: false,
    error: "Route not found."
  });
}

function errorHandler(err, req, res, next) {
  if (err && err.message && err.message.includes("CORS")) {
    return res.status(403).json({
      success: false,
      error: err.message
    });
  }

  console.error("Unhandled error:", err);

  return res.status(500).json({
    success: false,
    error: "Internal server error."
  });
}

module.exports = { notFoundHandler, errorHandler };
