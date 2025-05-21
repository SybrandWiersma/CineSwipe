const nodemailer = require('nodemailer');
const { mailUser, mailPass } = require('../config/mailConfig.js');

const transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: mailUser,
    pass: mailPass
  }
});

exports.sendVerificationEmail = async (to, token) => {
  const url = `http://localhost:3000/api/user/verify-email?token=${token}`;

  await transporter.sendMail({
    from: mailUser,
    to, 
    subject: 'Verify your email address',
    html: `<p>Please click <a href="${url}">here</a> to verify your email.</p>`
  });
};