var express = require('express');
var logger = require('morgan');

var inventoryRouter = require('./routes/inventory');
var healthRouter = require('./routes/health');
var { notFoundHandler, errorHandler } = require('./src/middleware/errorHandlers');
var { createInventoryRepository } = require('./src/repositories/inventoryRepository');
var { createInventoryService } = require('./src/services/inventoryService');

var app = express();
var inventoryRepository = createInventoryRepository();
var inventoryService = createInventoryService(inventoryRepository);

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/health', healthRouter);
app.use('/api/inventory', inventoryRouter(inventoryService));

app.use(notFoundHandler);
app.use(errorHandler);

app.locals.inventoryRepository = inventoryRepository;
app.locals.inventoryService = inventoryService;
app.resetData = function resetData(seedItems) {
  inventoryRepository.reset(seedItems);
};

module.exports = app;
