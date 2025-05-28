const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware.js');
const verifiedMiddleware = require('../middlewares/verifiedMiddleware.js');
const userService = require('../services/userService.js');

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Hello from user controller!');
});

router.post('/register', async (req, res) => {
  try {
    const { token, email } = await userService.register(req.body);

    await userService.resendVerificationEmail(email);
    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'Strict',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 1000,
    });
    res.status(201).json({ isVerified: false });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { token, isVerified, isAdmin, isGuest } = await userService.login(req.body);

    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'Strict',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 1000,
    });

    res.json({ isVerified, isAdmin, isGuest });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
});

router.get('/verify-email', async (req, res) => {
  try {
    const { token, isVerified } = await userService.verifyEmail(req.query.token);

    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'Strict',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 1000,
    });

    res.json({
      message: 'Email verified successfully',
      isVerified,
    });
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

router.get('/info', authMiddleware, verifiedMiddleware, async (req, res) => {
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