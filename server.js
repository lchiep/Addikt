// server.js
const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Middleware để đọc dữ liệu từ form (application/x-www-form-urlencoded và JSON)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Phục vụ file tĩnh từ thư mục public
app.use(express.static(path.join(__dirname, "public")));

// (Tùy chọn) Định nghĩa route gốc `/` để trả file HTML chính
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// (Giả lập) API xử lý đăng ký
app.post("/api/register", (req, res) => {
  const { username, password } = req.body;
  const usersFile = path.join(__dirname, "users.json");

  let users = [];
  if (fs.existsSync(usersFile)) {
    users = JSON.parse(fs.readFileSync(usersFile));
  }

  const userExists = users.find((u) => u.username === username);
  if (userExists) {
    return res.status(400).json({ message: "Tài khoản đã tồn tại" });
  }

  users.push({ username, password });
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
  res.json({ message: "Đăng ký thành công" });
});

// (Giả lập) API xử lý đăng nhập
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const usersFile = path.join(__dirname, "users.json");

  let users = [];
  if (fs.existsSync(usersFile)) {
    users = JSON.parse(fs.readFileSync(usersFile));
  }

  const user = users.find((u) => u.username === username && u.password === password);
  if (user) {
    res.json({ message: "Đăng nhập thành công" });
  } else {
    res.status(401).json({ message: "Sai tài khoản hoặc mật khẩu" });
  }
});

// Khởi động server
app.listen(PORT, () => {
  console.log(`✅ Server đang chạy tại http://localhost:${PORT}`);
});
