const twilio = require("twilio");

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;


console.log(accountSid,authToken);

// Uncomment this code for production

// if (!accountSid || !authToken) {
//   throw new Error("Missing Twilio credentials");
// }

module.exports = twilio(accountSid, authToken);