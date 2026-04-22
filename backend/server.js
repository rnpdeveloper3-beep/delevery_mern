// require("dotenv").config();
// const express = require("express");
// // const { sendOTPEmail } = require("./src/mail");
// // const swaggerUi = require("swagger-ui-express");
// // const swaggerSpec = require("./swagger");
// const app = express();
// const authRoutes = require("./src/routes/auth.routes");
// const twilioRoutes = require("./src/twilo/tw.route");



// app.use(express.json());
// app.use("/api/v1/auth", twilioRoutes);
// //swagger routes

// app.get("/health", (req, res) => {
//   return res.status(200).json({
//     success: true,
//     message: "Server is running",
//   });
// });
// // app.use('/api', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// app.use("/api/v1/auth", authRoutes);
// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });

require("dotenv").config();

const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const authRoutes = require("./src/routes/auth.routes");
const twilioRoutes = require("./src/twilo/tw.route");

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Server is running",
  });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/api/v1/auth", twilioRoutes);
app.use("/api/v1/auth", authRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});