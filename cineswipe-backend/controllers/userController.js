const express = require('express');
const auth = require('../middlewares/auth.js');

const userService = require('../services/userService.js');

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Hello from user controller!');
});

router.post('/register', async (req, res) => {
 try {
    const user = await userService.register(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/verify-email', async (req, res) => {
  try {
    await userService.verifyEmail(req.query.token);
    res.send('Email verified successfully');
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/resend-verification', async (req, res) => {
  try {
    await userService.resendVerificationEmail(req.body.email);
    res.json({ message: 'Verification email resent' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/login', async (req, res) => {
 try {
    const token = await userService.login(req.body);
    res.json({ token });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
});

router.post('/request-password-reset', async (req, res) => {
  try {
    await userService.requestPasswordReset(req.body.email);
    res.json({ message: 'Password reset email sent' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/reset-password', async (req, res) => {
  const { token, newPassword } = req.body;
  try {
    await userService.resetPassword(token, newPassword);
    res.json({ message: 'Password reset successful' });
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

router.delete('/delete', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    await userService.deleteUser(userId);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;