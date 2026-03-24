var AppError = require('../errors/AppError');

function notFoundHandler(req, res, next) {
  next(new AppError(404, 'Route not found', 'NOT_FOUND'));
}

function errorHandler(err, req, res, next) {
  var statusCode = err.statusCode || err.status || 500;
  var errorCode = err.code || 'INTERNAL_ERROR';

  if (statusCode >= 500 && !err.statusCode) {
    // Keep detailed errors out of API responses.
    console.error(err);
  }

  var response = {
    error: {
      code: errorCode,
      message: statusCode >= 500 ? 'Internal server error' : err.message
    }
  };

  if (err.details) {
    response.error.details = err.details;
  }

  res.status(statusCode).json(response);
}

module.exports = {
  notFoundHandler: notFoundHandler,
  errorHandler: errorHandler
};
