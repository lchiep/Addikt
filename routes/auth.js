const express = require("express");
const fs = require("fs");
const router = express.Router();

const USERS_FILE = "users.json";

// Đăng ký
router.post("/register", (req, res) => {
  const { username, password } = req.body;
  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf-8"));
  
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: "Tài khoản đã tồn tại" });
  }

  users.push({ username, password });
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.json({ message: "Đăng ký thành công" });
});

// Đăng nhập
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf-8"));

  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    res.json({ message: "Đăng nhập thành công" });
  } else {
    res.status(401).json({ message: "Sai tên đăng nhập hoặc mật khẩu" });
  }
});

module.exports = router;
