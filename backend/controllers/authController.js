const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "rahasia_umkm_super_aman";

// Generate JWT
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, JWT_SECRET, {
    expiresIn: "30d",
  });
};

// @desc    Register a new user
// @route   POST /auth/register
// @access  Public
const registerUser = (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400);
    return next(new Error("Masukkan username dan password"));
  }

  // Check if user exists
  db.query("SELECT * FROM users WHERE username = ?", [username], (err, results) => {
    if (err) {
      res.status(500);
      return next(new Error("Database error"));
    }

    if (results.length > 0) {
      res.status(400);
      return next(new Error("Username sudah terdaftar"));
    }

    // Default role is user. You can manually set admin directly in database.
    const role = "user";

    // Hash password
    bcrypt.genSalt(10, (err, salt) => {
      if (err) return next(err);
      bcrypt.hash(password, salt, (err, hashedPassword) => {
        if (err) return next(err);

        // Insert user
        db.query(
          "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
          [username, hashedPassword, role],
          (err, result) => {
            if (err) {
              res.status(500);
              return next(new Error("Gagal mendaftar pengguna"));
            }

            res.status(201).json({
              id: result.insertId,
              username,
              role,
              token: generateToken(result.insertId, role),
            });
          }
        );
      });
    });
  });
};

// @desc    Authenticate a user
// @route   POST /auth/login
// @access  Public
const loginUser = (req, res, next) => {
  const { username, password } = req.body;

  db.query("SELECT * FROM users WHERE username = ?", [username], (err, results) => {
    if (err) {
      res.status(500);
      return next(new Error("Database error"));
    }

    if (results.length === 0) {
      res.status(401);
      return next(new Error("Username atau password salah"));
    }

    const user = results[0];

    // Check password
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        res.status(500);
        return next(new Error("Server error"));
      }

      if (isMatch) {
        res.json({
          id: user.id,
          username: user.username,
          role: user.role,
          token: generateToken(user.id, user.role),
        });
      } else {
        res.status(401);
        return next(new Error("Username atau password salah"));
      }
    });
  });
};

// @desc    Get user data
// @route   GET /auth/me
// @access  Private
const getMe = (req, res, next) => {
  db.query("SELECT id, username, role, created_at FROM users WHERE id = ?", [req.user.id], (err, results) => {
    if (err || results.length === 0) {
      res.status(404);
      return next(new Error("User tidak ditemukan"));
    }
    res.json(results[0]);
  });
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
};
