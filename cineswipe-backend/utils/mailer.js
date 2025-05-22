const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASSWORD
  }
});

exports.sendVerificationEmail = async (to, token) => {
  const url = `http://localhost:3000/api/user/verify-email?token=${token}`;

  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to, 
    subject: 'Verify your email address',
    html: `<p>Please click <a href="${url}">here</a> to verify your email.</p>`
  });
};

exports.sendPasswordResetEmail = async (to, token) => {
  const resetLink = `http://localhost:5173/reset-password?token=${token}`;

  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to,
    subject: 'Password Reset Request',
    html: `<p>Click <a href="${resetLink}">here</a> to reset your password. This link expires in 15 minutes.</p>`
  });
};