// tests/trip.test.js
const request = require('supertest');
const app = require('../server');

describe('Trip Endpoints', () => {
  it('should create a new trip', async () => {
    const res = await request(app)
      .post('/api/trips')
      .send({ client: '507f1f77bcf86cd799439011', employee: '507f1f77bcf86cd799439012', vendor: '507f1f77bcf86cd799439013', date: new Date() });
    expect(res.statusCode).toBe(201);
  });
});
