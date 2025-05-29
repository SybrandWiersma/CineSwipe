module.exports = (req, res, next) => {
  if (!['POST', 'PUT', 'DELETE', 'PATCH'].includes(req.method)) {
    return next();
  }

  const csrfCookie = req.cookies?.['XSRF-TOKEN'];
  const csrfHeader = req.headers['x-xsrf-token'];

  if (!csrfCookie || !csrfHeader || csrfCookie !== csrfHeader) {
    console.warn(`CSRF token validation failed.`);
    return res.status(403).json({ error: 'Invalid CSRF token. Please refresh the page and try again.' });
  }

  next();
};
