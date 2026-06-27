const express = require("express");
const cors = require("cors");
const db = require("./db"); // koneksi ke MySQL
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const http = require("http");
const { Server } = require("socket.io");

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Izinkan semua origin untuk development
    methods: ["GET", "POST", "PUT", "DELETE"]
  }
});

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Prevent crash on DB errors
process.on('uncaughtException', (err) => {
  console.error('Ada error tidak terduga:', err.message);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Ada janji (promise) tidak tertangani:', reason);
});

/*
====================================
GET semua produk
====================================
*/
app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) {
      console.error(err);
      res.status(500).json({ message: "Error mengambil data" });
    } else {
      res.json(result);
    }
  });
});

/*
====================================
POST tambah produk (Support File Upload)
====================================
*/
app.post("/products", upload.single("image"), (req, res) => {
  const { name, price, stock, image_url } = req.body;

  // Use uploaded file if available, otherwise use image_url (link)
  const image = req.file ? req.file.filename : image_url;

  const sql =
    "INSERT INTO products (name, price, stock, image) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, price, stock, image], (err, result) => {
    if (err) {
      console.error(err);
      res.status(500).json({ message: "Error menambahkan produk" });
    } else {
      res.json({ message: "Produk berhasil ditambahkan", id: result.insertId });
    }
  });
});

/*
====================================
PUT update produk
====================================
*/
/*
====================================
PUT update produk (Support File Upload)
====================================
*/
app.put("/products/:id", upload.single("image"), (req, res) => {
  const { name, price, stock, image_url, existing_image } = req.body;
  const id = req.params.id;

  // 1. If new file uploaded -> use file
  // 2. Else if image_url (link) provided -> use link
  // 3. Else use existing_image
  const image = req.file ? req.file.filename : (image_url || existing_image);

  const sql =
    "UPDATE products SET name=?, price=?, stock=?, image=? WHERE id=?";

  db.query(sql, [name, price, stock, image, id], (err) => {
    if (err) {
      console.error(err);
      res.status(500).json({ message: "Error update produk" });
    } else {
      res.json({ message: "Produk berhasil diupdate" });
    }
  });
});

/*
====================================
DELETE produk
====================================
*/
app.delete("/products/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM products WHERE id=?", [id], (err) => {
    if (err) {
      console.error(err);
      res.status(500).json({ message: "Error hapus produk" });
    } else {
      res.json({ message: "Produk berhasil dihapus" });
    }
  });
});

/*
====================================
TEST SERVER
====================================
*/
app.get("/", (req, res) => {
  res.send("Backend + MySQL jalan!");
});

/*
====================================
ORDERING SYSTEM
====================================
*/

// Create orders table if not exists
const createOrdersTable = `
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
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

db.query(createOrdersTable, (err) => {
  if (err) console.error("Error creating orders table:", err);
  else {
    console.log("Orders table check/create success!");
    const alterTable = [
      "ALTER TABLE orders ADD COLUMN IF NOT EXISTS items TEXT",
      "ALTER TABLE orders ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'pending'",
      "ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_method VARCHAR(50) DEFAULT 'QRIS'",
      "ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_proof TEXT",
      "ALTER TABLE orders ADD COLUMN IF NOT EXISTS location TEXT",
      "ALTER TABLE orders ADD COLUMN IF NOT EXISTS order_date DATETIME DEFAULT CURRENT_TIMESTAMP"
    ];
    alterTable.forEach(sql => {
      db.query(sql, (err) => { });
    });
  }
});

db.query(createPaymentMethodsTable, (err) => {
  if (err) console.error("Error creating payment_methods table:", err);
  else {
    // Seed default if empty
    db.query("SELECT COUNT(*) as count FROM payment_methods", (err, result) => {
      if (result && result[0].count === 0) {
        db.query("INSERT INTO payment_methods (name, qr_image) VALUES ('QRIS', 'default_qris.png')");
      }
    });
  }
});

// GET all orders for admin
app.get("/orders", (req, res) => {
  db.query("SELECT * FROM orders ORDER BY order_date DESC", (err, result) => {
    if (err) {
      console.error(err);
      res.status(500).json({ message: "Gagal mengambil data pesanan" });
    } else {
      res.json(result);
    }
  });
});

// POST new order (customer side)
app.post("/orders", upload.single("payment_proof"), (req, res) => {
  const { total, items, customer_name, payment_method, location } = req.body;
  const itemsString = items;

  let parsedItems = [];
  try {
    if (itemsString) {
      parsedItems = JSON.parse(itemsString);
    }
  } catch (e) {
    console.error("Error parsing items", e);
  }

  const payment_proof = req.file ? req.file.filename : null;

  const sql = "INSERT INTO orders (total_price, items, customer_name, payment_method, payment_proof, location) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(sql, [total, itemsString, customer_name, payment_method || 'QRIS', payment_proof, location], (err, result) => {
    if (err) {
      console.error(err);
      res.status(500).json({ message: "Gagal memproses pesanan" });
    } else {
      // Kurangi stok untuk setiap item yang dipesan secara realtime
      if (parsedItems && parsedItems.length > 0) {
        let updateCount = 0;
        parsedItems.forEach(item => {
          const updateStockSql = "UPDATE products SET stock = GREATEST(stock - ?, 0) WHERE id = ?";
          db.query(updateStockSql, [item.quantity, item.id], (err2) => {
            if (err2) console.error("Error updating stock", err2);
            updateCount++;
            // Jika semua item selesai diupdate, emit event websocket
            if (updateCount === parsedItems.length) {
              io.emit("stockUpdated");
            }
          });
        });
      }

      res.json({ message: "Pesanan berhasil dibuat", id: result.insertId });
    }
  });
});

// GET track orders by customer name
app.get("/orders/track/:name", (req, res) => {
  const name = req.params.name;
  const sql = "SELECT * FROM orders WHERE customer_name = ? ORDER BY order_date DESC";
  db.query(sql, [name], (err, result) => {
    if (err) {
      res.status(500).json({ message: "Gagal melacak pesanan" });
    } else {
      res.json(result);
    }
  });
});

// PAYMENT METHODS API
app.get("/payment-methods", (req, res) => {
  db.query("SELECT * FROM payment_methods WHERE is_active = TRUE", (err, result) => {
    if (err) res.status(500).json({ message: "Gagal mengambil metode pembayaran" });
    else res.json(result);
  });
});

app.post("/payment-methods", upload.single("qr_image"), (req, res) => {
  const { name } = req.body;
  const qr_image = req.file ? req.file.filename : null;
  db.query("INSERT INTO payment_methods (name, qr_image) VALUES (?, ?)", [name, qr_image], (err) => {
    if (err) res.status(500).json({ message: "Gagal menambah metode pembayaran" });
    else res.json({ message: "Metode pembayaran ditambahkan" });
  });
});

app.delete("/payment-methods/:id", (req, res) => {
  db.query("DELETE FROM payment_methods WHERE id = ?", [req.params.id], (err) => {
    if (err) res.status(500).json({ message: "Gagal hapus metode pembayaran" });
    else res.json({ message: "Metode pembayaran dihapus" });
  });
});

// PUT update order status (admin side)
app.put("/orders/:id", (req, res) => {
  const { status } = req.body;
  const id = req.params.id;

  const sql = "UPDATE orders SET status = ? WHERE id = ?";
  db.query(sql, [status, id], (err) => {
    if (err) {
      console.error(err);
      res.status(500).json({ message: "Gagal update status pesanan" });
    } else {
      res.json({ message: "Status pesanan berhasil diperbarui" });
    }
  });
});

/*
====================================
JALANKAN SERVER
====================================
*/
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});