const jwt = require('jsonwebtoken');
const { User } = require('../models');
const JWT_SECRET = process.env.JWT_SECRET || 'geheim';

module.exports = async (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    const user = await User.findOne({ where: { user_id: decoded.id } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    req.user = {
      id: user.user_id,
      name: user.name,
      email: user.email,
      isVerified: user.is_verified,
      isGuest: user.is_guest,
      isAdmin: user.is_admin,
    };

    next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};
