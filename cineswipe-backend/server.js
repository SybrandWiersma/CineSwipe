const userController = require('./controllers/userController.js');
const groupController = require('./controllers/groupController.js');
const matchSessionController = require('./controllers/matchSessionController.js');
const movieController = require('./controllers/movieController.js');

const cookieParser = require('cookie-parser');
const cors = require('cors');

const express = require('express')
const server = express()
const port = 3000

if (process.env.TRUST_PROXY_HOPS) {
  server.set('trust proxy', Number(process.env.TRUST_PROXY_HOPS));
}

server.use(cookieParser());
server.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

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
