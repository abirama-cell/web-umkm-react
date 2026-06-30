const express = require("express");
const router = express.Router();
const upload = require("../middlewares/uploadMiddleware");
const {
  getPaymentMethods,
  createPaymentMethod,
  deletePaymentMethod,
} = require("../controllers/paymentMethodController");

router.route("/")
  .get(getPaymentMethods)
  .post(upload.single("qr_image"), createPaymentMethod);

router.route("/:id")
  .delete(deletePaymentMethod);

module.exports = router;
