const db = require("../db");

// @desc    Get all active payment methods
// @route   GET /payment-methods
// @access  Public
const getPaymentMethods = (req, res, next) => {
  db.query("SELECT * FROM payment_methods WHERE is_active = TRUE", (err, result) => {
    if (err) {
      console.error(err);
      res.status(500);
      return next(new Error("Gagal mengambil metode pembayaran"));
    }
    res.json(result);
  });
};

// @desc    Add a payment method
// @route   POST /payment-methods
// @access  Public (Admin)
const createPaymentMethod = (req, res, next) => {
  const { name } = req.body;
  const qr_image = req.file ? req.file.filename : null;
  db.query("INSERT INTO payment_methods (name, qr_image) VALUES (?, ?)", [name, qr_image], (err) => {
    if (err) {
      console.error(err);
      res.status(500);
      return next(new Error("Gagal menambah metode pembayaran"));
    }
    res.json({ message: "Metode pembayaran ditambahkan" });
  });
};

// @desc    Delete a payment method
// @route   DELETE /payment-methods/:id
// @access  Public (Admin)
const deletePaymentMethod = (req, res, next) => {
  db.query("DELETE FROM payment_methods WHERE id = ?", [req.params.id], (err) => {
    if (err) {
      console.error(err);
      res.status(500);
      return next(new Error("Gagal hapus metode pembayaran"));
    }
    res.json({ message: "Metode pembayaran dihapus" });
  });
};

module.exports = {
  getPaymentMethods,
  createPaymentMethod,
  deletePaymentMethod,
};
