const twilioClient = require("../config/twilioClient");
const {
  generateOtp,
  buildOtpMessage,
  saveOtp,
  getOtp,
  deleteOtp,
  incrementAttempts,
} = require("./password_gen");

// Uncomment this code for production
// const TWILIO_PHONE_NUMBER = process.env.TWILIO_PHONE_NUMBER;
// const MAX_ATTEMPTS = Number(process.env.OTP_MAX_ATTEMPTS || 5);

// if (!TWILIO_PHONE_NUMBER) {
//   throw new Error("Missing TWILIO_PHONE_NUMBER");
// }

// Uncomment this code for production
async function sendOtp(req, res) {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({
        success: false,
        message: "phone is required",
      });
    }

    const otp = generateOtp();

    saveOtp(phone, otp);

    
    await twilioClient.messages.create({
      body: buildOtpMessage(otp),
      from: TWILIO_PHONE_NUMBER,
      to: phone,
    });

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    console.error("sendOtp error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
}

async function verifyOtp(req, res) {
  try {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({
        success: false,
        message: "phone and otp are required",
      });
    }

    const otpData = getOtp(phone);

    if (!otpData) {
      return res.status(400).json({
        success: false,
        message: "OTP not found",
      });
    }

    if (Date.now() > otpData.expiresAt) {
      deleteOtp(phone);

      return res.status(400).json({
        success: false,
        message: "OTP expired",
      });
    }

    if (otpData.attempts >= MAX_ATTEMPTS) {
      deleteOtp(phone);

      return res.status(429).json({
        success: false,
        message: "Too many invalid attempts",
      });
    }

    if (otpData.otp !== otp) {
      incrementAttempts(phone);

      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    deleteOtp(phone);

    return res.status(200).json({
      success: true,
      message: "OTP verified successfully",
    });
  } catch (error) {
    console.error("verifyOtp error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
}

module.exports = {
  sendOtp,
  verifyOtp,
};