const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minuten
  max: 10,
  message: 'Te veel verzoeken, probeer het later opnieuw.',
});

module.exports = { authLimiter };