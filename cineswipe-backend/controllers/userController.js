const express = require('express');
const auth = require('../middlewares/auth.js');

const userService = require('../services/userService.js');

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Hello from user controller!');
});

router.post('/login', async (req, res) => {
 try {
    const token = await userService.login(req.body);
    res.json({ token });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
});

router.post('/register', async (req, res) => {
 try {
    const user = await userService.register(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/info', auth, async (req, res) => {
  try {
      const user = await userService.getUserById(req.user.id);
      res.json(user);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
});

module.exports = router;