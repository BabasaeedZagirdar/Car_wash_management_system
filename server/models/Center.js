const mongoose = require("mongoose");

const centerSchema = new mongoose.Schema(
  {
    centerName: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    manager: { type: String, required: true, trim: true },
    imageUrl: { type: String, trim: true },
    status: { type: String, trim: true, default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Center", centerSchema);

