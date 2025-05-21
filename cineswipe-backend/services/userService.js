const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { sendVerificationEmail } = require('../utils/mailer');

const JWT_SECRET = process.env.JWT_SECRET || "geheim";

exports.register = async ({ email, password, name }) => {
    const existing = await User.findOne({ where: { email } });
    if (existing) throw new Error('Email is already in use');

    const password_hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password_hash, name });
    return { id: user.user_id, email: user.email };
};

exports.verifyEmail = async (token) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const id = decoded.id;
    await User.update({ isVerified: true }, { where: { id } });
    return { success: true };
  } catch (err) {
    console.log(err);
    throw new Error('Invalid or expired token');
  }
};

exports.resendVerificationEmail = async (email) => {
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error('User not found');
  if (user.isVerified) throw new Error('Email is already verified');

  const token = jwt.sign({id: user.user_id }, JWT_SECRET, { expiresIn: '1h' });
  await sendVerificationEmail(user.email, token);
  return true;
};

exports.login = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error('Invalid credentials');

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) throw new Error('Invalid credentials');
  const token = jwt.sign({ id: user.user_id }, JWT_SECRET, { expiresIn: '1h' });
  return token;
};

exports.getUserById = async (id) => {
  const user = await User.findByPk(id);
  if (!user) throw new Error('User not found');
  return { id: user.user_id, email: user.email, name: user.name, is_admin: user.is_guest };
};