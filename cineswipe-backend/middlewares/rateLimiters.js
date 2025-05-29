const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Te veel verzoeken, probeer het later opnieuw.',
});

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Te veel verzoeken, probeer het later opnieuw.',
});

module.exports = { authLimiter, generalLimiter };