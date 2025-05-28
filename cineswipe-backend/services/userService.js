const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { sendVerificationEmail, sendPasswordResetEmail } = require('../utils/mailer');

const JWT_SECRET = process.env.JWT_SECRET || "geheim";

exports.register = async ({ email, password, name }) => {
  const existing = await User.findOne({ where: { email } });
  if (existing) throw new Error('Email is already in use');

  const password_hash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password_hash, name });

  const token = jwt.sign({ id: user.user_id }, JWT_SECRET, { expiresIn: '1h' });

  return { token, email: user.email };
};

exports.login = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error('Invalid credentials');

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) throw new Error('Invalid credentials');

  const token = jwt.sign({ id: user.user_id }, JWT_SECRET, { expiresIn: '1h' });

  return {
    token,
    isVerified: user.is_verified,
    isAdmin: user.is_admin,
    isGuest: user.is_guest,
  };
};

exports.verifyEmail = async (token) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const userId = decoded.id;

    await User.update({ is_verified: true }, { where: { user_id: userId } });

    const newToken = jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: '1h' });

    return {
      token: newToken,
      isVerified: true,
    };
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

  const token = jwt.sign({ id: user.user_id }, JWT_SECRET, { expiresIn: '15m' });

  await sendPasswordResetEmail(user.email, token);
};

exports.resetPassword = async (token, newPassword) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findByPk(decoded.id);
    if (!user) throw new Error('User not found');
    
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