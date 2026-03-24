var AppError = require('../errors/AppError');

function createInventoryService(inventoryRepository) {
  function listItems() {
    return inventoryRepository.list();
  }

  function getItemById(id) {
    var item = inventoryRepository.getById(id);

    if (!item) {
      throw new AppError(404, 'Inventory item not found', 'ITEM_NOT_FOUND');
    }

    return item;
  }

  function createItem(payload) {
    return inventoryRepository.create(payload);
  }

  return {
    listItems: listItems,
    getItemById: getItemById,
    createItem: createItem
  };
}

module.exports = {
  createInventoryService: createInventoryService
};
