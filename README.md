# InventoryJS API Example

Simple Express API example for an inventory manager with one table/entity:

- `id`
- `product`
- `price`
- `stock`
- `expirationDate` (optional)

## Requirements

- Node.js 22+
- npm

## Install and Run

```bash
npm install
npm start
```

Server runs on `http://localhost:3000`.

## API Endpoints

### Health

- `GET /health`

### Inventory

- `GET /api/inventory` - List all inventory items
- `GET /api/inventory/:id` - Get one inventory item
- `POST /api/inventory` - Create one inventory item
- `PUT /api/inventory/:id` - Reserved for user task (returns `501`)
- `DELETE /api/inventory/:id` - Reserved for user task (returns `501`)

### Example Create Request

```bash
curl -X POST http://localhost:3000/api/inventory \
  -H "Content-Type: application/json" \
  -d '{
    "product": "Milk",
    "price": 4.5,
    "stock": 10,
    "expirationDate": "2026-12-31"
  }'
```

### Example List Request

```bash
curl http://localhost:3000/api/inventory
```

## Validation Rules

- `product` must be a non-empty string
- `price` must be a number `>= 0`
- `stock` must be an integer `>= 0`
- `expirationDate` is optional, but must be a valid date string when provided

## Test Commands

```bash
npm test
npm run test:ci
```

## Travis CI

The project includes `.travis.yml` with:

- `npm ci` for deterministic installs
- `npm run test:ci` to execute the test suite
