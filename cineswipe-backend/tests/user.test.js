const request = require('supertest');
const app = require('../server'); // your Express app
const { User, sequelize } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || "geheim";

const testUser = {
  name: 'Test User',
  email: 'testuser@example.com',
  password: 'test123'
};

beforeEach(async () => {
  await User.destroy({ where: {} });
});

afterAll(async () => {
  await User.sequelize.close(); // clean up DB connection
});

describe('User Endpoints (Integration)', () => {
  describe('POST api/user/register', () => {
    it('should register a user', async () => {
      const res = await request(app)
        .post('/api/user/register')
        .send(testUser);

      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('id');
      expect(res.body.email).toBe(testUser.email);
    });

    it('should fail with duplicate email', async () => {
      await request(app).post('/api/user/register').send(testUser);

      const res = await request(app)
        .post('/api/user/register')
        .send(testUser);

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty('error');
    });
  });

  describe('POST api/user/login', () => {
    beforeEach(async () => {
      const password_hash = await bcrypt.hash(testUser.password, 10);
      await User.create({ ...testUser, password_hash });
    });

    it('should return a token with valid credentials', async () => {
      const res = await request(app)
        .post('/api/user/login')
        .send({ email: testUser.email, password: testUser.password });
        
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('token');
    });

    it('should return 401 with wrong password', async () => {
      const res = await request(app)
        .post('/api/user/login')
        .send({ email: testUser.email, password: 'wrongpass' });
      expect(res.statusCode).toBe(401);
      expect(res.body).toHaveProperty('error');
    });
  });

  describe('GET api/user/info', () => {
    let token;
    let user;

    beforeEach(async () => {
      const password_hash = await bcrypt.hash(testUser.password, 10);
      user = await User.create({ ...testUser, password_hash });

      token = jwt.sign({ id: user.user_id }, JWT_SECRET, { expiresIn: '1h' });
    });

    it('should return user info with valid token', async () => {
      const res = await request(app)
        .get('/api/user/info')
        .set('Authorization', `Bearer ${token}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.email).toBe(user.email);
    });

    it('should return 401 without token', async () => {
      const res = await request(app).get('/api/user/info');

      expect(res.statusCode).toBe(401);
    });
  });
});
