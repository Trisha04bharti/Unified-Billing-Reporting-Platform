// tests/auth.test.js
const request = require('supertest');
const app = require('../server');

describe('Auth Endpoints', () => {
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'testuser@email.com', password: 'pass123', role: 'Admin' });
    expect(res.statusCode).toEqual(201);
  });
});
