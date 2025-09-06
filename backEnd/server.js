// 📦 backend/server.js
require("dotenv").config();
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcryptjs");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 5000;
const JWT_SECRET = process.env.JWT_SECRET || "default_secret_key";

// Middleware
app.use(express.json());
app.use(cors({
    origin: ["http://localhost:3000", "http://192.168.0.252:3000"],
    methods: ["POST", "GET"],
    credentials: true
}));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Database
const db = new sqlite3.Database("./users.db");

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        idInfo TEXT PRIMARY KEY,
        password TEXT,
        Name TEXT,
        Surname TEXT,
        userType TEXT,
        email TEXT UNIQUE NOT NULL,
        phone TEXT NOT NULL,
        faculty TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS bookings (
        id TEXT PRIMARY KEY,
        email TEXT,
        date TEXT,
        gym TEXT,
        time TEXT,
        court INTEGER,
        total INTEGER,
        status TEXT,
        slip TEXT
    )`);
});

// 🔐 Auth Middleware
const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Token not provided" });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(403).json({ message: "Invalid token" });
    }
};

// 🔹 Register
app.post("/register", async (req, res) => {
    const { password, name, surname, userType, email, idInfo, phone, faculty } = req.body;

    if (!password?.trim() || !name?.trim() || !surname?.trim() || !userType?.trim() || !email?.trim() || !idInfo?.trim() || !phone?.trim() || (userType === 'student' && (!faculty || !faculty.trim()))) {
        return res.status(400).json({ message: "กรุณากรอกข้อมูลให้ครบทุกช่อง" });
    }

    db.get("SELECT * FROM users WHERE email = ?", [email], async (err, existingUser) => {
        if (existingUser) {
            return res.status(400).json({ message: "อีเมลนี้มีผู้ใช้งานแล้ว" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        db.run(
            `INSERT INTO users (idInfo, password, Name, Surname, userType, email, phone, faculty)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [idInfo.trim(), hashedPassword, name.trim(), surname.trim(), userType.trim(), email.trim(), phone.trim(), userType === 'student' ? faculty?.trim() : null],
            (err) => {
                if (err) {
                    console.error("Database Error:", err);
                    return res.status(400).json({ message: "เกิดข้อผิดพลาดในระบบฐานข้อมูล" });
                }
                res.status(201).json({ message: "ลงทะเบียนสำเร็จ!" });
            }
        );
    });
});

// 🔹 Login
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "กรุณาใส่อีเมลและรหัสผ่าน" });
    }

    db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
        if (!user) {
            return res.status(400).json({ message: "ไม่พบบัญชีผู้ใช้" });
        }

        const passwordValid = await bcrypt.compare(password, user.password);
        if (!passwordValid) {
            return res.status(400).json({ message: "รหัสผ่านไม่ถูกต้อง" });
        }

        const token = jwt.sign({ email: user.email }, JWT_SECRET, { expiresIn: "1h" });
        res.json({ token, userData: user });
    });
});

// 🔹 Get User (ใช้ email จาก body)
app.post("/getUser", (req, res) => {
    const { email } = req.body;

    db.get("SELECT * FROM users WHERE email = ?", [email], (err, user) => {
        if (err || !user) {
            return res.status(404).json({ message: "ไม่พบบัญชีผู้ใช้" });
        }
        res.json({ user });
    });
});
app.post("/change-password", authenticate, async (req, res) => {
    const { email, currentPassword, newPassword } = req.body;
  
    if (!email || !currentPassword || !newPassword) {
      return res.status(400).json({ message: "ข้อมูลไม่ครบ" });
    }
  
    db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
      if (err || !user) return res.status(404).json({ message: "ไม่พบบัญชีผู้ใช้" });
  
      const passwordMatch = await bcrypt.compare(currentPassword, user.password);
      if (!passwordMatch) return res.status(400).json({ message: "รหัสผ่านเดิมไม่ถูกต้อง" });
  
      const hashedNewPassword = await bcrypt.hash(newPassword, 10);
      db.run("UPDATE users SET password = ? WHERE email = ?", [hashedNewPassword, email], (err) => {
        if (err) return res.status(500).json({ message: "เปลี่ยนรหัสผ่านล้มเหลว" });
        res.json({ message: "เปลี่ยนรหัสผ่านสำเร็จ" });
      });
    });
  });
  

// 🔹 Get Bookings (ดึงจาก token)
app.get("/bookings", authenticate, (req, res) => {
    const email = req.user.email;
    db.all("SELECT * FROM bookings WHERE email = ? ORDER BY date DESC", [email], (err, rows) => {
        if (err) return res.status(500).json({ message: "ไม่สามารถดึงข้อมูลได้" });
        res.json({ bookings: rows });
    });
});

// 📋 Generate Booking ID
function generateBookingId() {
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

const upload = multer({ dest: "uploads/" });

// 🔹 Create Booking (ใช้ token ดึง email)
app.post("/booking", authenticate, upload.single("slip"), (req, res) => {
    const email = req.user.email; // ดึงจาก token
    const id = generateBookingId();
    const {
        date,
        gym,
        time,
        court,
        total,
        status
    } = req.body;
    const slip = req.file?.filename || null;

    if (!date || !time || !court || !total || !status) {
        return res.status(400).json({ message: "ข้อมูลไม่ครบ" });
    }

    db.run(
        `INSERT INTO bookings (id, email, date, gym, time, court, total, status, slip)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, email, date, gym, time, court, total, status, slip],
        function (err) {
            if (err) {
                console.error("Booking DB Error:", err);
                return res.status(500).json({ message: "ไม่สามารถบันทึกข้อมูลการจองได้" });
            }
            const booking = { id, email, date, gym, time, court, total, status, slip };
            res.status(201).json({ message: "บันทึกการจองสำเร็จ", booking });
        }
    );
});

// 🔹 Get Booking by ID
app.get("/booking/:id", (req, res) => {
    const { id } = req.params;
    db.get("SELECT * FROM bookings WHERE id = ?", [id], (err, row) => {
        if (err || !row) {
            return res.status(404).json({ message: "ไม่พบข้อมูลการจอง" });
        }
        res.json({ booking: row });
    });
});

// ✅ Start Server
app.listen(5000, '0.0.0.0', () => {
    console.log("Server is running on port 5000");
  });
  