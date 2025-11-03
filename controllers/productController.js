const { createProduct, getAllProducts, getProductsByUser } = require("../models/productModel");

// Get all products
const getProducts = (req, res) => {
  getAllProducts((err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

// Add product
const addProduct = (req, res) => {
  const { user_id, name, price, description, image_url, location } = req.body;

  if (!user_id || !name || !price || !description || !location)
    return res.status(400).json({ message: "All fields are required" });

  createProduct(user_id, name, price, description, image_url || "", location, (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(201).json({ id: result.insertId, user_id, name, price, description, image_url, location });
  });
};

// Get products by user
const getUserProducts = (req, res) => {
  const { user_id } = req.params;
  getProductsByUser(user_id, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

module.exports = { getProducts, addProduct, getUserProducts };
