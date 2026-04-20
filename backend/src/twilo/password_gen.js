const crypto = require("crypto");

const otpStore = new Map();

function generateOtp(length = 6) {
  let otp = "";

  for (let i = 0; i < length; i++) {
    otp += crypto.randomInt(0, 10).toString();
  }

  return otp;
}

function buildOtpMessage(otp) {
  return `Your OTP is ${otp}. It is valid for 5 minutes.`;
}

function saveOtp(phone, otp) {
  otpStore.set(phone, {
    otp,
    attempts: 0,
    expiresAt: Date.now() + Number(process.env.OTP_EXPIRY_MS || 300000),
  });
}

function getOtp(phone) {
  return otpStore.get(phone);
}

function deleteOtp(phone) {
  otpStore.delete(phone);
}

function incrementAttempts(phone) {
  const data = otpStore.get(phone);
  if (!data) return null;

  data.attempts += 1;
  otpStore.set(phone, data);
  return data;
}

module.exports = {
  generateOtp,
  buildOtpMessage,
  saveOtp,
  getOtp,
  deleteOtp,
  incrementAttempts,
};