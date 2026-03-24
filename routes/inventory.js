var express = require('express');
var AppError = require('../src/errors/AppError');
var { validateCreateInventoryPayload } = require('../src/validators/inventoryValidators');

function createInventoryRouter(inventoryService) {
  var router = express.Router();

  router.get('/', function listInventory(req, res, next) {
    try {
      var items = inventoryService.listItems();
      res.status(200).json({ data: items });
    } catch (error) {
      next(error);
    }
  });

  router.get('/:id', function getInventoryItem(req, res, next) {
    try {
      var id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        throw new AppError(400, 'Id must be a positive integer', 'INVALID_ID');
      }

      var item = inventoryService.getItemById(id);
      res.status(200).json({ data: item });
    } catch (error) {
      next(error);
    }
  });

  router.post('/', function createInventoryItem(req, res, next) {
    try {
      var validationErrors = validateCreateInventoryPayload(req.body);

      if (validationErrors.length > 0) {
        throw new AppError(400, 'Validation failed', 'VALIDATION_ERROR', validationErrors);
      }

      var createdItem = inventoryService.createItem({
        product: req.body.product.trim(),
        price: req.body.price,
        stock: req.body.stock,
        expirationDate: req.body.expirationDate || null
      });

      res.status(201).json({ data: createdItem });
    } catch (error) {
      next(error);
    }
  });

  // Reserved for the user implementation task.
  router.put('/:id', function updateInventoryItem(req, res) {
    res.status(501).json({
      error: {
        code: 'NOT_IMPLEMENTED',
        message: 'Update endpoint is intentionally left for the user task'
      }
    });
  });

  // Reserved for the user implementation task.
  router.delete('/:id', function deleteInventoryItem(req, res) {
    res.status(501).json({
      error: {
        code: 'NOT_IMPLEMENTED',
        message: 'Delete endpoint is intentionally left for the user task'
      }
    });
  });

  return router;
}

module.exports = createInventoryRouter;
