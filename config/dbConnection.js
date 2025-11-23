const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.CONNECTION_STRING;
  if (!uri) throw new Error('CONNECTION_STRING is not defined in .env');

  const conn = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
    connectTimeoutMS: 10000,
  });

  console.log(`MongoDB connected: ${conn.connection.host} / ${conn.connection.name}`);
  return conn;
};

module.exports = connectDB;
