const db = require("../config/db");

// Add a product
const createProduct = (user_id, name, price, description, image_url, location, callback) => {
  const sql = `
    INSERT INTO products (user_id, name, price, description, image_url, location)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  db.query(sql, [user_id, name, price, description, image_url, location], callback);
};

// Get all products with seller info
const getAllProducts = (callback) => {
  const sql = `
    SELECT p.*, u.name AS seller_name, u.email AS seller_email
    FROM products p
    JOIN users u ON p.user_id = u.id
    ORDER BY p.created_at DESC
  `;
  db.query(sql, callback);
};

// Get products by user
const getProductsByUser = (user_id, callback) => {
  const sql = "SELECT * FROM products WHERE user_id = ? ORDER BY created_at DESC";
  db.query(sql, [user_id], callback);
};

module.exports = { createProduct, getAllProducts, getProductsByUser };
