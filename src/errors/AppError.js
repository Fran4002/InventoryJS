function AppError(statusCode, message, code, details) {
  this.name = 'AppError';
  this.statusCode = statusCode;
  this.message = message;
  this.code = code || 'APP_ERROR';
  this.details = details || null;
}

AppError.prototype = Object.create(Error.prototype);
AppError.prototype.constructor = AppError;

module.exports = AppError;
