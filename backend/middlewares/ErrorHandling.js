/** @format */

const ErrorHandling = (err, req, res, next) => {
  return res.status(err.status || 500).json({
    success: false,
    message: err.message || "Une erreur est survenue",
  });
};
module.exports = ErrorHandling;
