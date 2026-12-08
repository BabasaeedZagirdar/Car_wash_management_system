const express = require("express");
const {
  addService,
  getServices,
  updateService,
  deleteService,
} = require("../controllers/serviceController");

const router = express.Router();

router.post("/add", addService);
router.get("/", getServices);
router.put("/:id", updateService);
router.delete("/:id", deleteService);

module.exports = router;
