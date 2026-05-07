const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware.js');
const csrfProtectionMiddleware = require('../middlewares/csrfProtectionMiddleware.js');
const { authLimiter, loginLimiter, generalLimiter } = require('../middlewares/rateLimiters.js');
const userService = require('../services/userService.js');
const { setAuthCookies, clearAuthCookies, setGuestCookie } = require('../utils/auth.js');

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Hello from user controller!');
});

router.post('/register', authLimiter, async (req, res) => {
  try {
    const { token, refreshToken, csrfToken } = await userService.register(req.body);

    setAuthCookies(res, token, refreshToken, csrfToken);
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/login', loginLimiter, async (req, res) => {
  try {
    const { token, refreshToken, csrfToken } = await userService.login(req.body);
    setAuthCookies(res, token, refreshToken, csrfToken);
  
    res.json({ message: 'Logged in' });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
});

router.post('/refresh', generalLimiter, csrfProtectionMiddleware, async (req, res) => {
  try {
    const refreshToken = req.cookies?.refresh_token;
    const { token, refreshToken: newRefreshToken, csrfToken } = await userService.refreshSession(refreshToken);

    setAuthCookies(res, token, newRefreshToken, csrfToken);
    res.json({ message: 'Token refreshed' });
  } catch (err) {
    res.status(403).json({ error: err.message });
  }
});

router.get('/verify-email', authLimiter, async (req, res) => {
  try {
    const { token, refreshToken, csrfToken } = await userService.verifyEmail(req.query.token);

    setAuthCookies(res, token, refreshToken, csrfToken);

    res.json({ message: 'Email verified successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/logout', generalLimiter, authMiddleware, csrfProtectionMiddleware, (req, res) => {
  clearAuthCookies(res);
  res.json({ message: 'Logged out' });
});


router.post('/resend-verification', authLimiter, async (req, res) => {
  try {
    await userService.resendVerificationEmail(req.body.email);
    res.json({ message: 'Verification email resent' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/request-password-reset', authLimiter, async (req, res) => {
  try {
    await userService.requestPasswordReset(req.body.email);
    res.json({ message: 'Password reset email sent' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/reset-password', authLimiter, async (req, res) => {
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

router.delete('/delete', authMiddleware, csrfProtectionMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    await userService.deleteUser(userId);
    clearAuthCookies(res);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/guest-login', authLimiter, async (req, res) => {
  try {
    const { token, refreshToken, csrfToken, guestToken } = await userService.loginGuest(req.body);
    setAuthCookies(res, token, refreshToken, csrfToken);
    setGuestCookie(res, guestToken);
    res.status(200).json({ message: "Logged in as guest" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/guest-restore-check', async (req, res) => {
  const guest_token = req.cookies?.guest_token;

  try {
    const result = await userService.checkGuestRestore(guest_token);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/guest-restore', async (req, res) => {
  const guest_token = req.cookies?.guest_token;

  try {
    const { token, refreshToken, csrfToken } = await userService.restoreGuestSession(guest_token);

    setAuthCookies(res, token, refreshToken, csrfToken);
    res.json({ message: 'Guest session restored' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


module.exports = router;
