const express = require("express");
const router = express.Router();

const AppDataSource = require("../Database/DatabaseCreation");
const UnitPlant = require("../Database/Entities/UnitPlant");


// POST /HydroLodge/newUnitPlant
// expected parameters: int unitId, int plantTypeId, string plantName in body
// returns the created unitPlant object, or error
router.post("/HydroLodge/newUnitPlant", async (req, res) => {
  try {
    const unitPlantRepository = AppDataSource.getRepository(UnitPlant);

    const {
      plantId,
      creationDate,
      ...plantData
    } = req.body;

    // Validate required relational fields
    if (!plantData.unit || !plantData.plantType) {
      return res.status(400).json({
        message: "unit and plantType relationships are required.",
      });
    }

    if (!plantData.plantName) {
      return res.status(400).json({
        message: "plantName is required.",
      });
    }

    const plantCreationDate = new Date();

    const newPlant = unitPlantRepository.create({
      ...plantData,
      creationDate: plantCreationDate,
    });

    const savedPlant = await unitPlantRepository.save(newPlant);

    return res.status(200).json(savedPlant);

  } catch (error) {
    console.error("Error creating UnitPlant:", error);

    return res.status(500).json({
      message: "An error occurred while creating the plant.",
      error: error.message,
    });
  }
});


// PUT /HydroLodge/UpdateUnitPlantName
//expected parameters: int plantId, string plantName in body
//returns updated plant object with new name, or error
router.put("/HydroLodge/UpdateUnitPlantName", async (req, res) => {
  try {
    const unitPlantRepository = AppDataSource.getRepository(UnitPlant);
    const { plantId, plantName } = req.body;

    if (plantId === undefined || plantId === null) {
      return res.status(400).json({
        message: "plantId is required.",
      });
    }

    if (!plantName || typeof plantName !== "string") {
      return res.status(400).json({
        message: "A valid plantName is required.",
      });
    }

    const existingPlant = await unitPlantRepository.findOne({
      where: { plantId: plantId },
    });

    if (!existingPlant) {
      return res.status(404).json({
        message: "Plant not found.",
      });
    }

    // ONLY update name
    existingPlant.plantName = plantName;

    const updatedPlant = await unitPlantRepository.save(existingPlant);

    return res.status(200).json(updatedPlant);

  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while updating the plant name.",
      error: error.message,
    });
  }
});


// DELETE /HydroLodge/DeleteUnitPlant
// expected parameter: int plantId in body
// returns a 200 status with success message if deletion successful, or error
router.delete("/HydroLodge/DeleteUnitPlant", async (req, res) => {
  try {
    const unitPlantRepository = AppDataSource.getRepository(UnitPlant);
    const { plantId } = req.body;

    if (plantId === undefined || plantId === null) {
      return res.status(400).json({
        message: "plantId is required.",
      });
    }

    const plant = await unitPlantRepository.findOne({
      where: { plantId: plantId },
    });

    if (!plant) {
      return res.status(404).json({
        message: "No matching plant found.",
      });
    }

    await unitPlantRepository.remove(plant);

    return res.status(200).json({
      message: "Plant deleted successfully.",
    });

  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while deleting the plant.",
      error: error.message,
    });
  }
});


module.exports = router;