const express = require("express");
const router = express.Router();
const { getProducts, addProduct, getUserProducts } = require("../controllers/productController");

router.get("/", getProducts);
router.post("/", addProduct);
router.get("/user/:user_id", getUserProducts);

module.exports = router;
