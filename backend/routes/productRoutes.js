const express = require("express");
const router = express.Router();
const upload = require("../middlewares/uploadMiddleware");
const {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

router.route("/")
  .get(getProducts)
  .post(upload.single("image"), createProduct);

router.route("/:id")
  .put(upload.single("image"), updateProduct)
  .delete(deleteProduct);

module.exports = router;
