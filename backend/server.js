require("dotenv").config();
const express = require("express");
// const { sendOTPEmail } = require("./src/mail");

const app = express();
const authRoutes = require("./src/routes/auth.routes");
const twilioRoutes = require("./src/twilo/tw.route");

// app.use((req, res, next) => {
//   console.log("Incoming:", req.method, req.url);
//   next();
// });

// integrate auth routes
// app.use("/api/v1/auth", authRoutes);
// API to send OTP
// app.post("/send-otp", async (req, res) => {
//   try {
//     const { email } = req.body;
//     console.log(email)
//     app.use((req, res, next) => {
//   console.log("Incoming:", req.method, req.url);
//   next();
// });

//     const otp = await sendOTPEmail(email);

//     // TODO: store OTP in DB / cache with expiry
//     console.log("OTP:", otp);

//     res.json({ message: "OTP sent successfully" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to send OTP" });
//   }
// });
// const authRoutes = require("./src/auth/auth.routes");

app.use(express.json());
app.use("/api/v1/auth", twilioRoutes);

app.get("/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Server is running",
  });
});

app.use("/api/v1/auth", authRoutes);
app.listen(3000, () => {
  console.log("Server running on port 3000");
});