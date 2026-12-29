require("dotenv").config();

const required = [
  "MONGODB_URI",
  "TOKEN_SECRET",
  "CLOUD_NAME",
  "CLOUD_API_KEY",
  "CLOUD_API_SECRET",
];
for (const name of required) {
  if (!process.env[name]) throw new Error(`Variable ${name} is not set`);
}

module.exports = {
  port: process.env.PORT || 5005,
  mongoUri: process.env.MONGODB_URI,
  tokenSecret: process.env.TOKEN_SECRET,
  origin: process.env.ORIGIN || "http://localhost:3000",
  cloudinary: {
    cloudName: process.env.CLOUD_NAME,
    apiKey: process.env.CLOUD_API_KEY,
    apiSecret: process.env.CLOUD_API_SECRET,
  },
};
