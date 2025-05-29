const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware.js');
const userService = require('../services/userService.js');
const { setAuthCookies, verifyRefreshToken } = require('../utils/auth.js');

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Hello from user controller!');
});

router.post('/register', async (req, res) => {
  try {
    const { token, refreshToken } = await userService.register(req.body);

    setAuthCookies(res, token, refreshToken);
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { token, refreshToken } = await userService.login(req.body);
    setAuthCookies(res, token, refreshToken);
  
    res.json({ message: 'Logged in' });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
});

router.post('/refresh', async (req, res) => {
  try {
    const refreshToken = req.cookies?.refresh_token;
    const { token, refreshToken: newRefreshToken } = await userService.refreshSession(refreshToken);

    setAuthCookies(res, token, newRefreshToken);
    res.json({ message: 'Token refreshed' });
  } catch (err) {
    res.status(403).json({ error: err.message });
  }
});

router.get('/verify-email', async (req, res) => {
  try {
    const { token, refreshToken } = await userService.verifyEmail(req.query.token);

    setAuthCookies(res, token, refreshToken);

    res.json({ message: 'Email verified successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out' });
});


router.post('/resend-verification', async (req, res) => {
  try {
    await userService.resendVerificationEmail(req.body.email);
    res.json({ message: 'Verification email resent' });
  } catch (err) {
    res.status(400).json({ error: err.message });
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

router.get('/info', authMiddleware, async (req, res) => {
  try {
      const user = await userService.getUserById(req.user.id);
      res.json(user);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
});

router.delete('/delete', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    await userService.deleteUser(userId);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;