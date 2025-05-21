request = require('supertest');
const app = require('../server'); // or wherever your Express app is exported

describe('GET /ping', () => {
  it('should respond with pong', async () => {
    const res = await request(app).get('/ping');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('pong');
  });
});