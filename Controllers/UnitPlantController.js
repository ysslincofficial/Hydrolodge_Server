const express = require("express");
const router = express.Router();

const AppDataSource = require("../Database/DatabaseCreation");
const UnitPlant = require("../Database/Entities/UnitPlant");
const GrowthStageLogic = require("../Logic/GrowthStageLogic");


// GET /HydroLodge/GetUserUnitPlants
// expected parameter: int UnitId in body
// returns an array of unitplant objects from database with matching UnitId, or error
router.get("/HydroLodge/GetUserUnitPlants", async (req, res) => {
  try {
    const unitPlantRepository = AppDataSource.getRepository(UnitPlant);
    const { UnitId } = req.body;

    if (UnitId === undefined || UnitId === null) {
      return res.status(400).json({
        message: "a UnitId is required in the request body.",
      });
    }

    var unitPlants = await unitPlantRepository.findAll({
      where: { unitId: UnitId },
    });

    if (!unitPlants) {
      return res.status(404).json({
        message: "A matching UnitId does not exist in database",
      });
    }

    //loops through all the plants assossicated with that unit and updates the growth stage based 
    // on the creation date using the GrowthStageLogic method
    for (let i = 0; i < unitPlants.length; i++) {
      const plant = unitPlants[i];
      unitPlants[i] =  GrowthStageLogic.GrowthStageMethods.updatedGrowthStage(plant.creationDate);
    }

    return res.json(unitPlants);

  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while retrieving the unit.",
      error: error.message,
    });
  }
});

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