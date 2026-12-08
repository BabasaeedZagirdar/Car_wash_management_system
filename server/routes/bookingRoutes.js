const express = require("express");
const {
  addBooking,
  getBookings,
  updateBookingStatus,
} = require("../controllers/bookingController");

const router = express.Router();

router.post("/add", addBooking);
router.get("/", getBookings);
router.put("/:id", updateBookingStatus);

module.exports = router;
