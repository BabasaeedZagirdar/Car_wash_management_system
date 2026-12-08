const express = require("express");
const { addCenter, getCenters } = require("../controllers/centerController");

const router = express.Router();

router.post("/add", addCenter);
router.get("/", getCenters);

module.exports = router;

