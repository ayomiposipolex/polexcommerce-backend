const db = require("../config/db");
const bcrypt = require("bcrypt");

// Find user by email
async function findUserByEmail(email) {
  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
}

// Create new user
async function createUser({ name, email, password }) {
  const hashedPassword = await bcrypt.hash(password, 10);
  const [result] = await db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, hashedPassword]
  );

  return { id: result.insertId, name, email };
}

module.exports = { findUserByEmail, createUser };
