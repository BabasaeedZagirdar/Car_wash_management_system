const express = require("express");
const { addEnquiry, getEnquiries } = require("../controllers/enquiryController");

const router = express.Router();

router.post("/add", addEnquiry);
router.get("/", getEnquiries);

module.exports = router;
