const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { sendVerificationEmail, sendPasswordResetEmail } = require('../utils/mailer');
const { generateTokens, verifyRefreshToken, generateGuestToken, verifyGuestToken } = require('../utils/auth.js');

const JWT_SECRET = process.env.JWT_SECRET || "geheim";

exports.register = async ({ email, password, name }) => {
  const existing = await User.findOne({ where: { email } });
  if (existing) throw new Error('Email is already in use');

  const password_hash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password_hash, name });

  const { token, refreshToken, csrfToken } = generateTokens(user.user_id);

  try {
    await sendVerificationEmail(user.email, token);
  } catch (err) {
    await user.destroy();
    throw new Error('Failed to send verification email. Please try again.');
  }

  return { token, refreshToken, csrfToken, user };
};

exports.login = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error('Invalid credentials');

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) throw new Error('Invalid credentials');

  const { token, refreshToken, csrfToken } = generateTokens(user.user_id);

  return { token, refreshToken, csrfToken };
};

exports.refreshSession = async (refreshToken) => {
  if (!refreshToken) throw new Error('No refresh token provided');
  
  let decoded;
  try {
    decoded = verifyRefreshToken(refreshToken);
  } catch (err) {
    throw new Error('Invalid or expired refresh token');
  }

  const user = await User.findByPk(decoded.id);
  if (!user) throw new Error('User not found');

  const { token: newToken, csrfToken: newCsrfToken } = generateTokens(user.user_id);
  return { token: newToken, refreshToken, csrfToken: newCsrfToken };
};

exports.verifyEmail = async (token) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const userId = decoded.id;

    await User.update({ is_verified: true }, { where: { user_id: userId } });

    const { token: newToken, refreshToken, csrfToken } = generateTokens(userId);

    return {token: newToken, refreshToken, csrfToken};
  } catch (err) {
    throw new Error('Invalid or expired token');
  }
};

exports.resendVerificationEmail = async (email) => {
  const user = await User.findOne({ where: { email } });

  if (!user) throw new Error('User not found');
  if (user.is_verified) throw new Error('Email is already verified');

  const token = jwt.sign({ id: user.user_id }, JWT_SECRET, { expiresIn: '1h' });

  await sendVerificationEmail(user.email, token);
  return true;
};

exports.requestPasswordReset = async (email) => {
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error('User not found');
  if (!user.is_verified) throw new Error('Account is not verified.');

  const token = jwt.sign({ id: user.user_id }, JWT_SECRET, { expiresIn: '15m' });

  await sendPasswordResetEmail(user.email, token);
};

exports.resetPassword = async (token, newPassword) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findByPk(decoded.id);
    if (!user) throw new Error('User not found');
    if (!user.is_verified) throw new Error('Account is not verified.');
    
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password_hash = hashedPassword;
    await user.save();

    return true;
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      throw new Error('Reset link has expired.');
    }
    if (err.name === 'JsonWebTokenError') {
      throw new Error('Invalid reset link.');
    }
    throw err;
  }
};

exports.getUserById = async (id) => {
  const user = await User.findByPk(id);
  if (!user) throw new Error('User not found');
  return {
    id: user.user_id,
    email: user.email,
    name: user.name,
    is_admin: user.is_admin,
    is_guest: user.is_guest,
    is_verified: user.is_verified,
  };
};

exports.deleteUser = async (userId) => {
  const user = await User.findByPk(userId);
  if (!user) {
    throw new Error('User not found');
  }
  await user.destroy();
  return true;
};

exports.loginGuest = async ({ name, groupCode }) => {
  if (!name || !groupCode) throw new Error("Name and group code are required");

  const { Group, User, in_group } = require('../models');
  const group = await Group.findOne({ where: { join_code: groupCode } });
  if (!group) throw new Error("Group not found");

  const user = await User.create({
    name,
    email: null,
    password_hash: 'guest',
    is_guest: true,
    is_verified: true,
  });

  await in_group.create({
    user_id: user.user_id,
    group_id: group.group_id,
  });

  const { token, refreshToken, csrfToken } = generateTokens(user.user_id);
  const guestToken = generateGuestToken(user.user_id);

  return { token, refreshToken, csrfToken, guestToken };
};

exports.restoreGuestSession = async (guestToken) => {
  let decoded;
  try {
    decoded = verifyGuestToken(guestToken);
  } catch (err) {
    throw new Error('Invalid or expired guest token');
  }

  if (decoded.type !== 'guest') {
    throw new Error('Not a guest token');
  }

  const user = await User.findByPk(decoded.id);
  if (!user || !user.is_guest) {
    throw new Error('Guest user not found');
  }

  const { token, refreshToken, csrfToken } = generateTokens(user.user_id);
  return { token, refreshToken, csrfToken };
};

exports.checkGuestRestore = async (guestToken) => {
  if (!guestToken) return { valid: false };

  const decoded = verifyGuestToken(guestToken);
    
  if (decoded.type !== 'guest') throw new Error('Not a guest token');

  const user = await User.findByPk(decoded.id);
  if (!user || !user.is_guest) throw new Error('Guest user not found');

  return { valid: true, name: user.name, };
};