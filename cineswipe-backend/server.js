const express = require('express')
const server = express()
const port = 3000

const mariadb = require('mariadb');
const pool = mariadb.createPool({
    host: process.env.DB_HOST, 
    port: process.env.DB_PORT, 
    user: process.env.DB_USER, 
    password: process.env.DB_PASSWORD, 
    database: process.env.DB_NAME,
});

server.get('/', (req, res) => {
    res.send('Hello Steve!');
});

server.get('/apiv1/actors', async (req, res) => {
    conn = await pool.getConnection();
	const rows = await conn.query("SELECT * FROM actor");
    conn.release(); //release to pool
    res.json({ rows });
});

server.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});