const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
//Send OTP mail
async function sendOTPEmail(toEmail) {
  const otp = generateOTP();

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: toEmail,
    subject: "Your OTP Code",
    text: `Your OTP is ${otp}`
  });

  return otp;
}

module.exports = { sendOTPEmail };