const express = require("express");
const router = express.Router();
const upload = require("../middlewares/uploadMiddleware");
const { protect } = require("../middlewares/authMiddleware");
const {
  getOrders,
  createOrder,
  trackOrder,
  updateOrderStatus,
} = require("../controllers/orderController");

// GET all orders — open for admin panel (no token needed)
router.route("/")
  .get(getOrders)
  .post(protect, upload.single("payment_proof"), createOrder); // POST tetap butuh login

// Track order by name — public
router.route("/track/:name")
  .get(trackOrder);

// Update order status — open for admin panel (no token needed)
router.route("/:id")
  .put(updateOrderStatus);

module.exports = router;
