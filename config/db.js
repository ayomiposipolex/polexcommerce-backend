// config/db.js
const mysql = require("mysql2");
const dotenv = require("dotenv");

dotenv.config();

// ✅ Use .promise() for async/await support
const db = mysql
  .createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  })
  .promise();

db.connect()
  .then(() => console.log("Connected to MySQL database!"))
  .catch((err) => console.error("Database connection failed:", err));

module.exports = db;
