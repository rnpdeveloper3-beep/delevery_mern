const express = require("express");
const multer = require("multer");
const User = require("../models/User");
const {
  uploadUserImage,
  createAndUploadDefaultAvatar,
} = require("../services/avatar.service");
const bcrypt = require("bcryptjs");
const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/register", upload.single("avatar"), async (req, res) => {
  try {
   const { name, gender, email, phone, lat, lng, password } = req.body;

    if (!name || !gender || !email || !phone || !lat || !lng || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({
      $or: [{ phone }, { email }],
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email or phone already exists",
      });
    }
    //For the hashing password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const avatarUrl = req.file
      ? await uploadUserImage(req.file)
      : await createAndUploadDefaultAvatar(name);

const user = await User.create({
  name,
  gender,
  email,
  phone,
  password:hashedPassword, //  correct place
  avatarUrl,
  location: {
    lat: Number(lat),
    lng: Number(lng),
  },
});
    return res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (err) {
    return res.status(500).json({
      message: "User registration failed",
      error: err.message,
    });
  }
});

router.post("/register", (req, res) => {
  res.json({ message: "Register route working" });
});
module.exports = router;