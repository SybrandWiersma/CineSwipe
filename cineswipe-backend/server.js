const UserController = require('./controllers/UserController.js');
const GroupController = require('./controllers/GroupController.js');
const MatchSessionController = require('./controllers/MatchSessionController.js');
const MovieController = require('./controllers/MovieController.js');

const express = require('express')
const server = express()
const port = 3000

server.get('/', (req, res) => {
  res.send('Backend running!');
});

server.use(express.json());
server.use('/api/user', UserController);
server.use('/api/group', GroupController);
server.use('/api/match_session', MatchSessionController);
server.use('/api/movie', MovieController);


server.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});