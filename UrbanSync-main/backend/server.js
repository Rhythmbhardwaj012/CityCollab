require("dotenv").config();
const cors = require("cors")
const PORT = process.env.PORT || 4521;
const express = require("express");
const app = express();

// Set up database connection
require("./config/dbConnection");

// Middleware to parse incoming requests
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors())



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} ${process.env.APP_URI}`);
});
