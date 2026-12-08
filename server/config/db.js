const mongoose = require("mongoose");
const dns = require("dns");

const connectDB = async () => {
  try {
    // Work around networks/DNS resolvers that break Node's SRV lookups for mongodb+srv.
    // You can override via DNS_SERVERS="8.8.8.8,1.1.1.1" in .env if needed.
    const dnsServers = (process.env.DNS_SERVERS || "8.8.8.8,1.1.1.1")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (dnsServers.length) dns.setServers(dnsServers);

    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
