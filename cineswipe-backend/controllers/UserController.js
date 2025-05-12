const express = require('express');
const auth = require('../middlewares/auth');

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Hello from user controller!');
});

router.post('/login', (req, res) => {

});

router.post('/register', (req, res) => {

});

router.get('/user_info', auth, (req, res) => {
    res.test
});

module.exports = router;