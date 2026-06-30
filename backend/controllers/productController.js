const db = require("../db");

// @desc    Get all products
// @route   GET /products
// @access  Public
const getProducts = (req, res, next) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) {
      console.error(err);
      res.status(500);
      return next(new Error("Error mengambil data produk"));
    }
    res.json(result);
  });
};

// @desc    Create a product
// @route   POST /products
// @access  Public (Admin in future)
const createProduct = (req, res, next) => {
  const { name, price, stock, image_url } = req.body;

  // Use uploaded file if available, otherwise use image_url (link)
  const image = req.file ? req.file.filename : image_url;

  const sql = "INSERT INTO products (name, price, stock, image) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, price, stock, image], (err, result) => {
    if (err) {
      console.error(err);
      res.status(500);
      return next(new Error("Error menambahkan produk"));
    }
    res.json({ message: "Produk berhasil ditambahkan", id: result.insertId });
  });
};

// @desc    Update a product
// @route   PUT /products/:id
// @access  Public (Admin in future)
const updateProduct = (req, res, next) => {
  const { name, price, stock, image_url, existing_image } = req.body;
  const id = req.params.id;

  // 1. If new file uploaded -> use file
  // 2. Else if image_url (link) provided -> use link
  // 3. Else use existing_image
  const image = req.file ? req.file.filename : (image_url || existing_image);

  const sql = "UPDATE products SET name=?, price=?, stock=?, image=? WHERE id=?";

  db.query(sql, [name, price, stock, image, id], (err) => {
    if (err) {
      console.error(err);
      res.status(500);
      return next(new Error("Error update produk"));
    }
    res.json({ message: "Produk berhasil diupdate" });
  });
};

// @desc    Delete a product
// @route   DELETE /products/:id
// @access  Public (Admin in future)
const deleteProduct = (req, res, next) => {
  const id = req.params.id;

  db.query("DELETE FROM products WHERE id=?", [id], (err) => {
    if (err) {
      console.error(err);
      res.status(500);
      return next(new Error("Error hapus produk"));
    }
    res.json({ message: "Produk berhasil dihapus" });
  });
};

module.exports = {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};
