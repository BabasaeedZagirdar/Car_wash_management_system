const Center = require("../models/Center");

const seedDefaultCentersIfEmpty = async () => {
  const existing = await Center.estimatedDocumentCount();
  if (existing > 0) return;

  await Center.insertMany([
    {
      centerName: "A1",
      city: "Local",
      state: "Local",
      address: "A1 Center Address",
      manager: "Manager A1",
      imageUrl: "../images/A1.jpg",
    },
    {
      centerName: "Diamond",
      city: "Local",
      state: "Local",
      address: "Diamond Center Address",
      manager: "Manager Diamond",
      imageUrl: "../images/diamond.jpg",
    },
    {
      centerName: "Urban",
      city: "Local",
      state: "Local",
      address: "Urban Center Address",
      manager: "Manager Urban",
      imageUrl: "../images/urban1.png",
    },
    {
      centerName: "Washngtown",
      city: "Local",
      state: "Local",
      address: "Washngtown Center Address",
      manager: "Manager Washngtown",
      imageUrl: "../images/washngtown.jpg",
    },
  ]);
};

const addCenter = async (req, res) => {
  try {
    const { centerName, city, state, address, manager, imageUrl, status } = req.body;

    if (!centerName || !city || !state || !address || !manager) {
      return res.status(400).json({
        success: false,
        message: "centerName, city, state, address, and manager are required",
      });
    }

    const center = await Center.create({
      centerName,
      city,
      state,
      address,
      manager,
      imageUrl,
      status,
    });

    return res.status(201).json({
      success: true,
      message: "Center created successfully",
      data: center,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create center",
      error: error.message,
    });
  }
};

const getCenters = async (req, res) => {
  try {
    await seedDefaultCentersIfEmpty();
    const centers = await Center.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: centers.length,
      data: centers,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch centers",
      error: error.message,
    });
  }
};

module.exports = { addCenter, getCenters };

