var request = require('supertest');
var app = require('../app');

describe('Inventory API', function () {
  beforeEach(function () {
    app.resetData();
  });

  describe('GET /health', function () {
    it('returns service health', async function () {
      var response = await request(app).get('/health');

      expect(response.status).toBe(200);
      expect(response.body).toEqual({ status: 'ok' });
    });
  });

  describe('POST /api/inventory', function () {
    it('creates an item without expirationDate', async function () {
      var payload = {
        product: 'Milk',
        price: 4.5,
        stock: 10
      };

      var response = await request(app).post('/api/inventory').send(payload);

      expect(response.status).toBe(201);
      expect(response.body.data).toEqual({
        id: 1,
        product: 'Milk',
        price: 4.5,
        stock: 10,
        expirationDate: null
      });
    });

    it('creates an item with expirationDate', async function () {
      var payload = {
        product: 'Yogurt',
        price: 3.25,
        stock: 8,
        expirationDate: '2026-12-31'
      };

      var response = await request(app).post('/api/inventory').send(payload);

      expect(response.status).toBe(201);
      expect(response.body.data.id).toBe(1);
      expect(response.body.data.expirationDate).toBe('2026-12-31');
    });

    it('returns validation error for empty product', async function () {
      var response = await request(app).post('/api/inventory').send({
        product: '   ',
        price: 2,
        stock: 1
      });

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('returns validation error for invalid price', async function () {
      var response = await request(app).post('/api/inventory').send({
        product: 'Apple',
        price: -1,
        stock: 1
      });

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('returns validation error for invalid stock', async function () {
      var response = await request(app).post('/api/inventory').send({
        product: 'Apple',
        price: 1,
        stock: 1.2
      });

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('returns validation error for invalid expirationDate', async function () {
      var response = await request(app).post('/api/inventory').send({
        product: 'Bread',
        price: 1.5,
        stock: 3,
        expirationDate: 'not-a-date'
      });

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });
  });

  describe('GET /api/inventory', function () {
    it('lists all created items', async function () {
      await request(app).post('/api/inventory').send({
        product: 'Milk',
        price: 4.5,
        stock: 10
      });
      await request(app).post('/api/inventory').send({
        product: 'Cheese',
        price: 9.99,
        stock: 2,
        expirationDate: '2027-01-01'
      });

      var response = await request(app).get('/api/inventory');

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveLength(2);
      expect(response.body.data[0].id).toBe(1);
      expect(response.body.data[1].id).toBe(2);
    });
  });

  describe('GET /api/inventory/:id', function () {
    it('returns one item by id', async function () {
      await request(app).post('/api/inventory').send({
        product: 'Butter',
        price: 7.25,
        stock: 4
      });

      var response = await request(app).get('/api/inventory/1');

      expect(response.status).toBe(200);
      expect(response.body.data.product).toBe('Butter');
    });

    it('returns not found for unknown id', async function () {
      var response = await request(app).get('/api/inventory/999');

      expect(response.status).toBe(404);
      expect(response.body.error.code).toBe('ITEM_NOT_FOUND');
    });

    it('returns bad request for invalid id format', async function () {
      var response = await request(app).get('/api/inventory/not-a-number');

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('INVALID_ID');
    });
  });

  describe('PUT /api/inventory/:id', function () {
    it('returns not implemented', async function () {
      var response = await request(app).put('/api/inventory/1').send({
        product: 'Updated milk'
      });

      expect(response.status).toBe(501);
      expect(response.body.error.code).toBe('NOT_IMPLEMENTED');
    });
  });

  describe('DELETE /api/inventory/:id', function () {
    it('returns not implemented', async function () {
      var response = await request(app).delete('/api/inventory/1');

      expect(response.status).toBe(501);
      expect(response.body.error.code).toBe('NOT_IMPLEMENTED');
    });
  });
});
