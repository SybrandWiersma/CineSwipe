const verifiedMiddleware = (req, res, next) => {
  if (!req.user || !req.user.isVerified) {
    return res.status(403).json({
      error: "Email not verified. Please verify your email to access this resource.",
    });
  }

  next();
};

module.exports = verifiedMiddleware;
