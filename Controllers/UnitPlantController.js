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
    const { UnitID } = req.body;

    if (UnitID === undefined || UnitID === null) {
      return res.status(400).json({
        message: "a UnitId is required in the request body.",
      });
    }

    var unitPlants = await unitPlantRepository.find({
      where: { UnitID: UnitID },
    });

    if (!unitPlants) {
      return res.status(404).json({
        message: "A matching UnitID does not exist in database",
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

// GET /HydroLodge/GetUserUnitPlant
// expected parameter: int UnitId in body
// returns a unitplant objects from database with matching unitPlantId, or error
router.get("/HydroLodge/GetUserUnitPlant", async (req, res) => {
  try {
    const unitPlantRepository = AppDataSource.getRepository(UnitPlant);
    const { UnitPlantID } = req.body;

    if (UnitPlantID === undefined || UnitPlantID === null) {
      return res.status(400).json({
        message: "a unitPlantID is required in the request body.",
      });
    }

    var unitPlant = await unitPlantRepository.find({
      where: { UnitPlantID: UnitPlantID },
    });

    if (!unitPlant) {
      return res.status(404).json({
        message: "A matching UnitPlantId does not exist in database",
      });
    }

    unitPlant =  GrowthStageLogic.GrowthStageMethods.updatedGrowthStage(unitPlant.creationDate);
    return res.json(unitPlant);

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
      PlantID,
      CreationDate,
      ...plantData
    } = req.body;

    // Validate required relational fields
    if (!plantData.Unit || !plantData.PlantType) {
      return res.status(400).json({
        message: "unit and plantType relationships are required.",
      });
    }

    if (!plantData.PlantName) {
      return res.status(400).json({
        message: "plantName is required.",
      });
    }

    const plantCreationDate = new Date();

    const newPlant = unitPlantRepository.create({
      ...plantData,
      CreationDate: plantCreationDate,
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
    const { PlantID, PlantName } = req.body;

    if (PlantID === undefined || PlantID === null) {
      return res.status(400).json({
        message: "plantID is required.",
      });
    }

    if (!PlantName || typeof PlantName !== "string") {
      return res.status(400).json({
        message: "A valid plantName is required.",
      });
    }

    const existingPlant = await unitPlantRepository.findOne({
      where: { PlantID: PlantID },
    });

    if (!existingPlant) {
      return res.status(404).json({
        message: "Plant not found.",
      });
    }

    // ONLY update name
    existingPlant.PlantName = PlantName;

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
    const { PlantID } = req.body;

    if (PlantID === undefined || PlantID === null) {
      return res.status(400).json({
        message: "PlantID is required.",
      });
    }

    const plant = await unitPlantRepository.findOne({
      where: { PlantID: PlantID },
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