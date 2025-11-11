// tests/vendor.test.js
const request = require('supertest');
const app = require('../server');

describe('Vendor Endpoints', () => {
  it('should fetch all vendors', async () => {
    const res = await request(app)
      .get('/api/vendors');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
