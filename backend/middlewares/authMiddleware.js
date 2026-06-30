const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "rahasia_umkm_super_aman";

// Protect route (wajib login)
const protect = (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      next();
    } catch (error) {
      console.error(error);
      res.status(401);
      return next(new Error("Tidak ada otorisasi, token gagal"));
    }
  }

  if (!token) {
    res.status(401);
    return next(new Error("Tidak ada otorisasi, tidak ada token"));
  }
};

// Admin only middleware
const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403);
    return next(new Error("Akses ditolak, bukan admin"));
  }
};

module.exports = { protect, admin };
