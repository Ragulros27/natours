const mongoose = require('mongoose');

const dotenv = require('dotenv');

// Load environment variables from the .env file
dotenv.config({ path: './config.env' });

const app = require('./app');

// Replace <db_password> with the actual password from the environment variable
const DB = process.env.DATABASE.replace(
  '<db_password>',
  process.env.DATABASE_PASSWORD,
);

// Connect to MongoDB
mongoose
  // .connect(process.env.DATABASE_LOCAL,{
  .connect(DB)
  .then(() => {
    console.log('DB connection successful');
  })
  .catch((err) => {
    console.error('DB connection error:', err); // Added error handling
  });

const port = process.env.PORT || 5001;
app.listen(port, () => {
  console.log(`App running on port ${port}`);
});
