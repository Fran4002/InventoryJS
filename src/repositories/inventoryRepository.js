function createInventoryRepository() {
  var items = [];
  var nextId = 1;

  function cloneItem(item) {
    return {
      id: item.id,
      product: item.product,
      price: item.price,
      stock: item.stock,
      expirationDate: item.expirationDate || null
    };
  }

  function list() {
    return items.map(cloneItem);
  }

  function getById(id) {
    var item = items.find(function (currentItem) {
      return currentItem.id === id;
    });

    return item ? cloneItem(item) : null;
  }

  function create(payload) {
    var item = {
      id: nextId,
      product: payload.product,
      price: payload.price,
      stock: payload.stock,
      expirationDate: payload.expirationDate || null
    };

    nextId += 1;
    items.push(item);
    return cloneItem(item);
  }

  function reset(seedItems) {
    items = [];
    nextId = 1;

    if (!Array.isArray(seedItems)) {
      return;
    }

    seedItems.forEach(function (seedItem) {
      var item = {
        id: Number(seedItem.id) || nextId,
        product: seedItem.product,
        price: seedItem.price,
        stock: seedItem.stock,
        expirationDate: seedItem.expirationDate || null
      };

      items.push(item);
      nextId = Math.max(nextId, item.id + 1);
    });
  }

  return {
    list: list,
    getById: getById,
    create: create,
    reset: reset
  };
}

module.exports = {
  createInventoryRepository: createInventoryRepository
};
