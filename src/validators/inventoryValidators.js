function isValidDateString(value) {
  var date = new Date(value);
  return !Number.isNaN(date.getTime());
}

function validateCreateInventoryPayload(payload) {
  var errors = [];

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return [{ field: 'body', message: 'Request body must be a JSON object' }];
  }

  if (typeof payload.product !== 'string' || payload.product.trim().length === 0) {
    errors.push({ field: 'product', message: 'Product is required and must be a non-empty string' });
  }

  if (typeof payload.price !== 'number' || Number.isNaN(payload.price) || payload.price < 0) {
    errors.push({ field: 'price', message: 'Price is required and must be a number greater than or equal to 0' });
  }

  if (
    typeof payload.stock !== 'number' ||
    !Number.isInteger(payload.stock) ||
    payload.stock < 0
  ) {
    errors.push({ field: 'stock', message: 'Stock is required and must be an integer greater than or equal to 0' });
  }

  if (payload.expirationDate !== undefined && payload.expirationDate !== null) {
    if (typeof payload.expirationDate !== 'string' || !isValidDateString(payload.expirationDate)) {
      errors.push({ field: 'expirationDate', message: 'ExpirationDate must be a valid date string' });
    }
  }

  return errors;
}

module.exports = {
  validateCreateInventoryPayload: validateCreateInventoryPayload
};
