const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: "smtp.postmarkapp.com",
  port: 587,
  auth: {
    user: process.env.POSTMARK_API_KEY,  // your API token
    pass: process.env.POSTMARK_API_KEY   // same as user
  }
});

module.exports = transporter;