const express = require("express");
const cors = require("cors");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");
const db = require("./db"); // Initialize db connection and tables
const { errorHandler } = require("./middlewares/errorMiddleware");

// Import Routes
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentMethodRoutes = require("./routes/paymentMethodRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const server = http.createServer(app);

// Setup Socket.io
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"], // Batasi CORS hanya untuk frontend lokal
    methods: ["GET", "POST", "PUT", "DELETE"]
  }
});

// Set io to app so it can be accessed in controllers
app.set("io", io);

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// Middlewares
app.use(cors({
  origin: ["http://localhost:5173", "http://127.0.0.1:5173"]
}));
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Prevent crash on DB errors (Optional, better handled by errorMiddleware, but keeping for legacy safety)
process.on('uncaughtException', (err) => {
  console.error('Ada error tidak terduga:', err.message);
});
process.on('unhandledRejection', (reason, promise) => {
  console.error('Ada janji (promise) tidak tertangani:', reason);
});

// Ensure tables are created (from legacy server.js)
const createUsersTable = `
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)`;

const createOrdersTable = `
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  customer_name VARCHAR(255),
  total_price DECIMAL(10, 2),
  items TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  payment_method VARCHAR(50) DEFAULT 'QRIS',
  payment_proof TEXT,
  location TEXT,
  order_date DATETIME DEFAULT CURRENT_TIMESTAMP
)`;

const createPaymentMethodsTable = `
CREATE TABLE IF NOT EXISTS payment_methods (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  qr_image TEXT,
  is_active BOOLEAN DEFAULT TRUE
)`;

db.query(createUsersTable, (err) => {
  if (err) console.error("Error creating users table:", err);
});

db.query(createOrdersTable, (err) => {
  if (err) console.error("Error creating orders table:", err);
  else {
    const alterTable = [
      "ALTER TABLE orders ADD COLUMN IF NOT EXISTS user_id INT",
      "ALTER TABLE orders ADD COLUMN IF NOT EXISTS items TEXT",
      "ALTER TABLE orders ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'pending'",
      "ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_method VARCHAR(50) DEFAULT 'QRIS'",
      "ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_proof TEXT",
      "ALTER TABLE orders ADD COLUMN IF NOT EXISTS location TEXT",
      "ALTER TABLE orders ADD COLUMN IF NOT EXISTS order_date DATETIME DEFAULT CURRENT_TIMESTAMP"
    ];
    alterTable.forEach(sql => db.query(sql, () => { }));
  }
});

db.query(createPaymentMethodsTable, (err) => {
  if (err) console.error("Error creating payment_methods table:", err);
  else {
    db.query("SELECT COUNT(*) as count FROM payment_methods", (err, result) => {
      if (result && result[0].count === 0) {
        db.query("INSERT INTO payment_methods (name, qr_image) VALUES ('QRIS', 'default_qris.png')");
      }
    });
  }
});

// API Routes
app.get("/", (req, res) => res.send("Backend + MySQL jalan! (MVC Version)"));
app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/payment-methods", paymentMethodRoutes);

// Global Error Handler Middleware
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});