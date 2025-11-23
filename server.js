// load env first
require('dotenv').config();

const express = require('express');
const errorHandler = require('./middleware/errorHandler');
const connectDB = require('./config/dbConnection');

const app = express();
app.use(express.json());
app.use('/api/contacts', require('./routes/ContactRoutes'));
app.use(errorHandler);

const port = process.env.PORT || 3000;

// connect to DB, then start server
const start = async () => {
  try {
    await connectDB(); // ensure DB is connected before listening
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
};

start();

// handle unhandled promise rejections (optional but useful)
process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION:', err);
  process.exit(1);
});
