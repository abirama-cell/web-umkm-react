const db = require("../db");

// @desc    Get all orders
// @route   GET /orders
// @access  Public (Admin)
const getOrders = (req, res, next) => {
  db.query("SELECT * FROM orders ORDER BY order_date DESC", (err, result) => {
    if (err) {
      console.error(err);
      res.status(500);
      return next(new Error("Gagal mengambil data pesanan"));
    }
    res.json(result);
  });
};

// @desc    Create new order
// @route   POST /orders
// @access  Public
const createOrder = (req, res, next) => {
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
  const user_id = req.user.id; // From protect middleware

  const sql = "INSERT INTO orders (user_id, total_price, items, customer_name, payment_method, payment_proof, location) VALUES (?, ?, ?, ?, ?, ?, ?)";
  db.query(sql, [user_id, total, itemsString, customer_name, payment_method || 'QRIS', payment_proof, location], (err, result) => {
    if (err) {
      console.error(err);
      res.status(500);
      return next(new Error("Gagal memproses pesanan"));
    }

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
            const io = req.app.get("io");
            if (io) io.emit("stockUpdated");
          }
        });
      });
    }

    res.json({ message: "Pesanan berhasil dibuat", id: result.insertId });
  });
};

// @desc    Track orders by customer name
// @route   GET /orders/track/:name
// @access  Public
const trackOrder = (req, res, next) => {
  const name = req.params.name;
  const sql = "SELECT * FROM orders WHERE customer_name = ? ORDER BY order_date DESC";
  db.query(sql, [name], (err, result) => {
    if (err) {
      console.error(err);
      res.status(500);
      return next(new Error("Gagal melacak pesanan"));
    }
    res.json(result);
  });
};

// @desc    Update order status
// @route   PUT /orders/:id
// @access  Public (Admin)
const updateOrderStatus = (req, res, next) => {
  const { status } = req.body;
  const id = req.params.id;

  const sql = "UPDATE orders SET status = ? WHERE id = ?";
  db.query(sql, [status, id], (err) => {
    if (err) {
      console.error(err);
      res.status(500);
      return next(new Error("Gagal update status pesanan"));
    }
    res.json({ message: "Status pesanan berhasil diperbarui" });
  });
};

module.exports = {
  getOrders,
  createOrder,
  trackOrder,
  updateOrderStatus,
};
