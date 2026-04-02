const express = require("express");
const router = express.Router();

const AppDataSource = require("../Database/DatabaseCreation");
const PlantType = require("../Database/Entities/PlantType");

// GET /HydroLodge/PlantType/:plantTypeID
// expected parameter: int plantTypeID in URL
// returns a plantType object from database with matching plantTypeID, or error
router.get("/HydroLodge/PlantType/:plantTypeID", async (req, res) => {
  try {
    const plantTypeRepository = AppDataSource.getRepository(PlantType);
    const { plantTypeID } = req.params;

    // Validate ID
    if (!plantTypeID || isNaN(plantTypeID)) {
      return res.status(400).json({
        message: "A valid plantTypeID is required in the URL.",
      });
    }

    const plantType = await plantTypeRepository.findOne({
      where: { PlantTypeID: parseInt(plantTypeID) },
    });

    if (!plantType) {
      return res.status(404).json({
        message: "PlantType not found.",
      });
    }

    return res.status(200).json(plantType);

  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while retrieving the plant type.",
      error: error.message,
    });
  }
});

module.exports = router;