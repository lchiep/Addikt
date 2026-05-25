const express = require("express");
const router = express.Router();

let cart = [];

// Thêm sản phẩm vào giỏ
router.post("/add", (req, res) => {
  const { id, name, price } = req.body;
  cart.push({ id, name, price });
  res.json({ message: "Đã thêm vào giỏ hàng", cart });
});

// Xem giỏ hàng
router.get("/", (req, res) => {
  res.json(cart);
});

// Xóa giỏ hàng
router.post("/clear", (req, res) => {
  cart = [];
  res.json({ message: "Đã xóa giỏ hàng" });
});

module.exports = router;
