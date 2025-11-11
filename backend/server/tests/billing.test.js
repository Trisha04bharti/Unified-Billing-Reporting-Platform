// tests/billing.test.js
const request = require('supertest');
const app = require('../server');

describe('Billing Endpoints', () => {
  it('should calculate billing for a trip', async () => {
    const res = await request(app)
      .post('/api/billing/calculate')
      .send({ tripId: '507f1f77bcf86cd799439011', model: 'Package' });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('amount');
  });
});
