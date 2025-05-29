const request = require('supertest');
const app = require('../server');
const { User } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
process.env.JWT_SECRET = 'testsecret';
process.env.JWT_REFRESH_SECRET = 'testrefresh';

jest.mock('../utils/mailer');

const testUser = {
  name: 'Testgebruiker',
  email: 'test@example.com',
  password: 'test1234'
};

beforeEach(async () => {
  await User.destroy({ where: {} });
});

afterAll(async () => {
  await User.sequelize.close();
});

describe('🔐 User Routes', () => {
  describe('POST /register', () => {
    it('registreert een nieuwe gebruiker', async () => {
      const res = await request(app).post('/api/user/register').send(testUser);
      expect(res.statusCode).toBe(201);
      expect(res.body.message).toBe('User registered successfully');
    });

    it('faalt bij dubbele registratie', async () => {
      await request(app).post('/api/user/register').send(testUser);
      const res = await request(app).post('/api/user/register').send(testUser);
      expect(res.statusCode).toBe(400);
    });
  });

  describe('POST /login', () => {
    beforeEach(async () => {
      const hash = await bcrypt.hash(testUser.password, 10);
      await User.create({ ...testUser, password_hash: hash, is_verified: true });
    });

    it('logt in met correcte gegevens', async () => {
      const res = await request(app).post('/api/user/login').send({
        email: testUser.email,
        password: testUser.password
      });
      expect(res.statusCode).toBe(200);
      expect(res.body.message).toBe('Logged in');
    });

    it('faalt met fout wachtwoord', async () => {
      const res = await request(app).post('/api/user/login').send({
        email: testUser.email,
        password: 'fout'
      });
      expect(res.statusCode).toBe(401);
    });
  });

  describe('GET /info', () => {
    let cookie;

    beforeEach(async () => {
      const hash = await bcrypt.hash(testUser.password, 10);
      const user = await User.create({ ...testUser, password_hash: hash, is_verified: true });
      const token = jwt.sign({ id: user.user_id }, 'testsecret');
      cookie = [`token=${token}`];
    });

    it('geeft gebruikersinfo terug met token', async () => {
      const res = await request(app).get('/api/user/info').set('Cookie', cookie);
      expect(res.statusCode).toBe(200);
      expect(res.body.email).toBe(testUser.email);
    });

    it('weigert toegang zonder token', async () => {
      const res = await request(app).get('/api/user/info');
      expect(res.statusCode).toBe(401);
    });
  });

  describe('POST /logout', () => {
    it('verwijdert cookies', async () => {
      const res = await request(app).post('/api/user/logout');
      expect(res.statusCode).toBe(401);
    });
  });

  describe('DELETE /delete', () => {
    let cookie;

    beforeEach(async () => {
      const hash = await bcrypt.hash(testUser.password, 10);
      const user = await User.create({ ...testUser, password_hash: hash, is_verified: true });
      const token = jwt.sign({ id: user.user_id }, 'testsecret');
      cookie = [`token=${token}`, 'XSRF-TOKEN=fake', 'refresh_token=fake'];
    });

    it('verwijdert gebruiker', async () => {
      const res = await request(app)
        .delete('/api/user/delete')
        .set('Cookie', cookie)
        .set('x-xsrf-token', 'fake');

      expect(res.statusCode).toBe(200);
      expect(res.body.message).toBe('User deleted successfully');
    });
  });
});
