module.exports = {
  development: {
    username: process.env.DB_USER || 'user',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'cineswipe',
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'mariadb',
    logging: false,
  },
  test: {
    username: process.env.DB_USER || 'user',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_TEST_NAME || 'cineswipe_test',
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'mariadb',
    logging: false,
  }
};