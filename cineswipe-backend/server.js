const userController = require('./controllers/userController.js');
const groupController = require('./controllers/groupController.js');
const matchSessionController = require('./controllers/matchSessionController.js');
const movieController = require('./controllers/movieController.js');

const cookieParser = require('cookie-parser');

const express = require('express')
const server = express()
const port = 3000

server.use(cookieParser());

server.get('/', (req, res) => {
  res.send('Backend running!');
});

server.use(express.json());
server.use('/api/user', userController);
server.use('/api/group', groupController);
server.use('/api/match_session', matchSessionController);
server.use('/api/movie', movieController);

if (require.main === module) {
  server.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
  });
}

module.exports = server;