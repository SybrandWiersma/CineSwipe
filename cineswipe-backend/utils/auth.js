const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const JWT_SECRET = process.env.JWT_SECRET || (process.env.NODE_ENV === 'test' && 'testsecret');
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || (process.env.NODE_ENV === 'test' && 'testrefresh');
const JWT_GUEST_SECRET = process.env.JWT_GUEST_SECRET || JWT_REFRESH_SECRET;

if (!JWT_SECRET || !JWT_REFRESH_SECRET || !JWT_GUEST_SECRET) {
  throw new Error('JWT_SECRET, JWT_REFRESH_SECRET and JWT_GUEST_SECRET must be defined in the environment variables.');
}

function generateTokens(userId) {
  const token = jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ id: userId }, JWT_REFRESH_SECRET, { expiresIn: '7d' });
  const csrfToken = crypto.randomBytes(32).toString('hex');
  return { token, refreshToken, csrfToken };
}

function generateGuestToken(userId) {
  const guestToken = jwt.sign({ id: userId, type: 'guest' }, JWT_GUEST_SECRET, { expiresIn: '30d' });
  return guestToken;
}

function verifyAccessToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

function verifyRefreshToken(token) {
  return jwt.verify(token, JWT_REFRESH_SECRET);
}

function verifyGuestToken(token) {
  return jwt.verify(token, JWT_GUEST_SECRET);
}


function setAuthCookies(res, token, refreshToken, csrfToken) {
  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'Strict',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 15 * 60 * 1000,
  });

  res.cookie('refresh_token', refreshToken, {
    httpOnly: true,
    sameSite: 'Strict',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.cookie('XSRF-TOKEN', csrfToken, {
    sameSite: 'Strict',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function setGuestCookie(res, guestToken) {
  res.cookie('guest_token', guestToken, {
    httpOnly: true,
    sameSite: 'Strict',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
}

function clearAuthCookies(res) {
  res.clearCookie('token', {
    httpOnly: true,
    sameSite: 'Strict',
    secure: process.env.NODE_ENV === 'production',
  });

  res.clearCookie('refresh_token', {
    httpOnly: true,
    sameSite: 'Strict',
    secure: process.env.NODE_ENV === 'production',
  });

  res.clearCookie('XSRF-TOKEN', {
    sameSite: 'Strict',
    secure: process.env.NODE_ENV === 'production',
  });
}

function clearGuestCookie(res) {
  res.clearCookie('guest_token', {
    httpOnly: true,
    sameSite: 'Strict',
    secure: process.env.NODE_ENV === 'production',
  });
}



module.exports = {
  generateTokens,
  generateGuestToken,
  verifyAccessToken,
  verifyRefreshToken,
  verifyGuestToken,
  setAuthCookies,
  setGuestCookie,
  clearAuthCookies,
  clearGuestCookie,
  JWT_SECRET,
  JWT_REFRESH_SECRET,
  JWT_GUEST_SECRET
};
