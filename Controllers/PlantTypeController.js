const express = require("express");
const router = express.Router();

const AppDataSource = require("../Database/DatabaseCreation");
const PlantType = require("../Database/Entities/PlantType");

// GET /HydroLodge/PlantType/:plantTypeID
// expected parameter: int plantTypeID in URL
// returns a plantType object from database with matching plantTypeID, or error
router.get("/HydroLodge/PlantType/:PlantTypeID", async (req, res) => {
  try {
    const plantTypeRepository = AppDataSource.getRepository(PlantType);
    const { PlantTypeID } = req.params;

    // Validate ID
    if (!PlantTypeID || isNaN(PlantTypeID)) {
      
      return res.status(400).json({
        message: "A valid plantTypeID is required as a request parameter.",
      });
    }

    const plantType = await plantTypeRepository.findOne({
      where: { PlantTypeID: parseInt(PlantTypeID) },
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

// GET /HydroLodge/GetPlantTypes
// returns all plant types with PlantTypeID and PlantName
router.get("/HydroLodge/GetPlantTypes", async (req, res) => {
  try {
    const plantTypeRepository = AppDataSource.getRepository(PlantType);

    const plantTypes = await plantTypeRepository.find({
      select: ["PlantTypeID", "PlantName"], // only return needed fields
    });

    if (!plantTypes || plantTypes.length === 0) {
      return res.status(404).json({
        message: "No plant types found.",
      });
    }

    return res.status(200).json(plantTypes);

  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while retrieving plant types.",
      error: error.message,
    });
  }
});

module.exports = router;