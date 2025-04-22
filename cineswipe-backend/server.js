const express = require('express')
const server = express()
const port = 3000

server.get('/', (req, res) => {
    res.send('Hello Steve!');
});

server.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});