const mongoose = require("mongoose");
const { mongoUri } = require("./env");

const connectDB = async () => {
  const conn = await mongoose.connect(mongoUri);
  console.log(`Connected to MongoDB: ${conn.connection.name}`);
};

module.exports = connectDB;
