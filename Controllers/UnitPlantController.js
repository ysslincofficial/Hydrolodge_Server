const express = require("express");
const router = express.Router();

const AppDataSource = require("../Database/DatabaseCreation");
const UnitPlant = require("../Database/Entities/UnitPlant");
const GrowthStageLogic = require("../Logic/GrowthStageLogic");

// helper to remove relationships from response
function mapUnitPlantResponse(plant, growthStage) {
  return {
    PlantID: plant.plantID,
    PlantName: plant.PlantName,
    CreationDate: plant.CreationDate,
    PlantTypeID: plant.PlantTypeID,
    UnitID: plant.unit.UnitID,
    GrowthStage: growthStage,
  };
}

// GET /HydroLodge/GetUserUnitPlants
// expected parameter: int UnitID in body
// returns an array of unitplant objects from database with matching UnitID, or error
// GET /HydroLodge/GetUserUnitPlants
router.get("/HydroLodge/GetUserUnitPlants", async (req, res) => {
  try {
    const unitPlantRepository = AppDataSource.getRepository(UnitPlant);
    const growthStageRepository = AppDataSource.getRepository("GrowthStage");
    const { UnitID } = req.body;

    if (UnitID === undefined || UnitID === null) {
      return res.status(400).json({
        message: "A UnitID is required in the request body.",
      });
    }

    let unitPlants = await unitPlantRepository.find({
      where: {
        unit: {
          UnitID: UnitID,
        },
      },
      relations: ["unit", "plantType"],
    });

    if (!unitPlants || unitPlants.length === 0) {
      return res.status(404).json({
        message: "A matching UnitID does not exist in database.",
      });
    }

    const response = [];

    for (let i = 0; i < unitPlants.length; i++) {
      let plant = unitPlants[i];

      const calculatedGrowthStage =
        GrowthStageLogic.GrowthStageMethods.updatedGrowthStage(
          plant.CreationDate
        );

      if (calculatedGrowthStage !== plant.GrowthStageID) {
        plant.GrowthStageID = calculatedGrowthStage;
        plant = await unitPlantRepository.save(plant);
      }

      const growthStage = await growthStageRepository.findOne({
        where: { GrowthStageID: plant.GrowthStageID },
      });

      response.push(mapUnitPlantResponse(plant, growthStage));
    }

    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while retrieving the unit plants.",
      error: error.message,
    });
  }
});

// GET /HydroLodge/GetUserUnitPlant
// expected parameter: int PlantID in body
// returns a unitplant object from database with matching PlantID, or error
// GET /HydroLodge/GetUserUnitPlant
router.get("/HydroLodge/GetUserUnitPlant", async (req, res) => {
  try {
    const unitPlantRepository = AppDataSource.getRepository(UnitPlant);
    const growthStageRepository = AppDataSource.getRepository("GrowthStage");
    const { PlantID } = req.body;

    if (PlantID === undefined || PlantID === null) {
      return res.status(400).json({
        message: "A PlantID is required in the request body.",
      });
    }

    let unitPlant = await unitPlantRepository.findOne({
      where: { plantID: PlantID },
      relations: ["unit", "plantType"],
    });

    if (!unitPlant) {
      return res.status(404).json({
        message: "A matching PlantID does not exist in database.",
      });
    }

    const calculatedGrowthStage =
      GrowthStageLogic.GrowthStageMethods.updatedGrowthStage(
        unitPlant.CreationDate
      );

    if (calculatedGrowthStage !== unitPlant.GrowthStageID) {
      unitPlant.GrowthStageID = calculatedGrowthStage;
      unitPlant = await unitPlantRepository.save(unitPlant);
    }

    const growthStage = await growthStageRepository.findOne({
      where: { GrowthStageID: unitPlant.GrowthStageID },
    });

    const response = mapUnitPlantResponse(unitPlant, growthStage);

    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while retrieving the unit plant.",
      error: error.message,
    });
  }
});

// GET /HydroLodge/GetUserUnitPlants
// expected parameter: int UnitID in body
// returns an array of unitplant objects from database with matching UnitID, or error
// GET /HydroLodge/GetUserUnitPlants
router.get("/HydroLodge/GetUserUnitPlants", async (req, res) => {
  try {
    const unitPlantRepository = AppDataSource.getRepository(UnitPlant);
    const growthStageRepository = AppDataSource.getRepository("GrowthStage");
    const { UnitID } = req.body;

    if (UnitID === undefined || UnitID === null) {
      return res.status(400).json({
        message: "A UnitID is required in the request body.",
      });
    }

    let unitPlants = await unitPlantRepository.find({
      where: {
        unit: {
          UnitID: UnitID,
        },
      },
      relations: ["unit", "plantType"],
    });

    if (!unitPlants || unitPlants.length === 0) {
      return res.status(404).json({
        message: "A matching UnitID does not exist in database.",
      });
    }

    const response = [];

    for (let i = 0; i < unitPlants.length; i++) {
      let plant = unitPlants[i];

      const calculatedGrowthStage =
        GrowthStageLogic.GrowthStageMethods.updatedGrowthStage(
          plant.CreationDate
        );

      if (calculatedGrowthStage !== plant.GrowthStageID) {
        plant.GrowthStageID = calculatedGrowthStage;
        plant = await unitPlantRepository.save(plant);
      }

      const growthStage = await growthStageRepository.findOne({
        where: { GrowthStageID: plant.GrowthStageID },
      });

      response.push(mapUnitPlantResponse(plant, growthStage));
    }

    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while retrieving the unit plants.",
      error: error.message,
    });
  }
});

// GET /HydroLodge/GetUserUnitPlant
// expected parameter: int PlantID in body
// returns a unitplant object from database with matching PlantID, or error
// GET /HydroLodge/GetUserUnitPlant
router.get("/HydroLodge/GetUserUnitPlant", async (req, res) => {
  try {
    const unitPlantRepository = AppDataSource.getRepository(UnitPlant);
    const growthStageRepository = AppDataSource.getRepository("GrowthStage");
    const { PlantID } = req.body;

    if (PlantID === undefined || PlantID === null) {
      return res.status(400).json({
        message: "A PlantID is required in the request body.",
      });
    }

    let unitPlant = await unitPlantRepository.findOne({
      where: { plantID: PlantID },
      relations: ["unit", "plantType"],
    });

    if (!unitPlant) {
      return res.status(404).json({
        message: "A matching PlantID does not exist in database.",
      });
    }

    const calculatedGrowthStage =
      GrowthStageLogic.GrowthStageMethods.updatedGrowthStage(
        unitPlant.CreationDate
      );

    if (calculatedGrowthStage !== unitPlant.GrowthStageID) {
      unitPlant.GrowthStageID = calculatedGrowthStage;
      unitPlant = await unitPlantRepository.save(unitPlant);
    }

    const growthStage = await growthStageRepository.findOne({
      where: { GrowthStageID: unitPlant.GrowthStageID },
    });

    const response = mapUnitPlantResponse(unitPlant, growthStage);

    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while retrieving the unit plant.",
      error: error.message,
    });
  }
});

// POST /HydroLodge/newUnitPlant
// expected parameters: int UnitID, int PlantTypeID, string PlantName in body
// returns the created unitPlant object, or error
router.post("/HydroLodge/newUnitPlant", async (req, res) => {
  try {
    const unitPlantRepository = AppDataSource.getRepository(UnitPlant);
    const unitRepository = AppDataSource.getRepository("Unit");
    const plantTypeRepository = AppDataSource.getRepository("PlantType");

    const { UnitID, PlantTypeID, PlantName } = req.body;

    if (!PlantName || typeof PlantName !== "string") {
      return res.status(400).json({
        message: "PlantName is required.",
      });
    }

    if (UnitID === undefined || UnitID === null) {
      return res.status(400).json({
        message: "UnitID is required.",
      });
    }

    if (PlantTypeID === undefined || PlantTypeID === null) {
      return res.status(400).json({
        message: "PlantTypeID is required.",
      });
    }


    const unit = await unitRepository.findOne({
      where: { UnitID: UnitID },
    });

    if (!unit) {
      return res.status(404).json({
        message: "Unit not found.",
      });
    }

    const plantType = await plantTypeRepository.findOne({
      where: { PlantTypeID: PlantTypeID },
    });

    if (!plantType) {
      return res.status(404).json({
        message: "PlantType not found.",
      });
    }

    const newPlant = unitPlantRepository.create({
      PlantName,
      CreationDate: new Date(),
      GrowthStageID : 1,
      PlantTypeID,
      unit,
      plantType,
    });

    const savedPlant = await unitPlantRepository.save(newPlant);

    return res.status(201).json(mapUnitPlantResponse(savedPlant));
  } catch (error) {
    console.error("Error creating UnitPlant:", error);

    return res.status(500).json({
      message: "An error occurred while creating the plant.",
      error: error.message,
    });
  }
});

// PUT /HydroLodge/UpdateUnitPlantName
// expected parameters: int PlantID, string PlantName in body
// returns updated plant object with new name, or error
router.put("/HydroLodge/UpdateUnitPlantName", async (req, res) => {
  try {
    const unitPlantRepository = AppDataSource.getRepository(UnitPlant);
    const growthStageRepository = AppDataSource.getRepository("GrowthStage");
    const { PlantID, PlantName } = req.body;

    if (PlantID === undefined || PlantID === null) {
      return res.status(400).json({
        message: "PlantID is required.",
      });
    }

    if (!PlantName || typeof PlantName !== "string" || PlantName.trim() === "") {
      return res.status(400).json({
        message: "A valid PlantName is required.",
      });
    }

    const existingPlant = await unitPlantRepository.findOne({
      where: {PlantID: PlantID },
      relations: ["unit", "plantType"],
    });

    if (!existingPlant) {
      return res.status(404).json({
        message: "Plant not found.",
      });
    }

    existingPlant.PlantName = PlantName.trim();

    await unitPlantRepository.save(existingPlant);

    const updatedPlant = await unitPlantRepository.findOne({
      where: { PlantID: PlantID },
      relations: ["unit", "plantType"],
    });

    const plantGrowthStage = await growthStageRepository.findOne({
      where: { GrowthStageID: updatedPlant.GrowthStageID },
    });

    return res
      .status(200)
      .json(mapUnitPlantResponse(updatedPlant, plantGrowthStage));
  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while updating the plant name.",
      error: error.message,
    });
  }
});

// DELETE /HydroLodge/DeleteUnitPlant
// expected parameter: int PlantID in body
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

    return res.status(204).json({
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