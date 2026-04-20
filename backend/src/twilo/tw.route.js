const express = require("express");
const { sendOtp, verifyOtp } = require("./tw.controller");

const router = express.Router();

router.post("/sms-send-otp", sendOtp);
router.post("/sms-verify-otp", verifyOtp);

module.exports = router;