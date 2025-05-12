const db = require('../db');

async function getAllMovies() {
  let conn;
  try {
    conn = await db.getConnection();
    const rows = await conn.query('SELECT * FROM Movie');
    return rows;
  } finally {
    if (conn) conn.release();
  }
}

module.exports = {
  getAllMovies,
};