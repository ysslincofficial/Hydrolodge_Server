const express = require("express");
const router = express.Router();

const AppDataSource = require("../Database/DatabaseCreation");
const UnitPlant = require("../Database/Entities/UnitPlant");
const GrowthStageLogic = require("../Logic/GrowthStageLogic");
const { LogError } = require("../Logic/LoggingLogic");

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

// GET /HydroLodge/GetUserUnitPlant
// expected parameter: int PlantID in Url
// returns a unitplant object from database with matching PlantID, or error
router.get("/HydroLodge/GetUserUnitPlant/:PlantID", async (req, res) => {
  try {
    const unitPlantRepository = AppDataSource.getRepository(UnitPlant);
    const growthStageRepository = AppDataSource.getRepository("GrowthStage");
    const { PlantID } = req.params;

    if (PlantID === undefined || PlantID === null) {
      return LogError(
        res,
        "UnitPlantController",
        PlantID,
        400,
        "A valid PlantID is required as a request parameter.",
        "/HydroLodge/GetUserUnitPlant"
      );
    }

    let unitPlant = await unitPlantRepository.findOne({
      where: { PlantID: PlantID },
      relations: ["unit", "plantType"],
    });

    if (!unitPlant) {
      return LogError(
        res,
        "UnitPlantController",
        PlantID,
        404,
        "A matching PlantID does not exist in database",
        "/HydroLodge/GetUserUnitPlant"
      );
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
     return LogError(
        res,
        "UnitPlantController",
        PlantID,
        500,
        error.message || "An error occurred while retrieving the unit plant.",
        "/HydroLodge/GetUserUnitPlant"
      );
  }
});

// GET /HydroLodge/GetUserUnitPlants
// expected parameter: int UnitID in Url
// returns an array of unitplant objects from database with matching UnitID, or error
// GET /HydroLodge/GetUserUnitPlants
router.get("/HydroLodge/GetUserUnitPlants/:UnitID", async (req, res) => {
  try {
    const unitPlantRepository = AppDataSource.getRepository(UnitPlant);
    const growthStageRepository = AppDataSource.getRepository("GrowthStage");
    const { UnitID } = req.params;

    if (UnitID === undefined || UnitID === null) {
      return LogError(
        res,
        "UnitID",
        UnitID,
        400,
        "A valid UnitID is required as a request parameter.",
        "/HydroLodge/GetUserUnitPlants"
      );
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
      return LogError(
        res,
        "UnitID",
        UnitID,
        404,
        "A matching UnitID does not exist in database.",
        "/HydroLodge/GetUserUnitPlants"
      );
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
    return LogError(
      res,
      "UnitID",
      UnitID,
      500,
      error.message || "An error occurred while retrieving the unit plants.",
      "/HydroLodge/GetUserUnitPlants"
    );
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
      return LogError(
        res,
        "UnitID",
        UnitID,
        400,
        "PlantName is required.",
        "/HydroLodge/GetUserUnitPlants"
      );

    }

    if (UnitID === undefined || UnitID === null) {
      return LogError(
        res,
        "UnitID",
        UnitID,
        400,
        "UnitID is required.",
        "/HydroLodge/GetUserUnitPlants"
      );
    }

    if (PlantTypeID === undefined || PlantTypeID === null) {
      return LogError(
        res,
        "PlantTypeID",
        PlantTypeID,
        400,
        "PlantTypeID is required.",
        "/HydroLodge/GetUserUnitPlants"
      );
    }


    const unit = await unitRepository.findOne({
      where: { UnitID: UnitID },
    });

    if (!unit) {
      return LogError(
        res,
        "UnitID",
        UnitID,
        404,
        "Unit not found.",
        "/HydroLodge/GetUserUnitPlants"
      );

    }

    const plantType = await plantTypeRepository.findOne({
      where: { PlantTypeID: PlantTypeID },
    });

    if (!plantType) {
      return LogError(
        res,
        "UnitID",
        UnitID,
        404,
        "PlantType not found.",
        "/HydroLodge/GetUserUnitPlants"
      );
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

    return LogError(
      res,
      "UnitID",
      UnitID,
      500,
      error.message || "An error occurred while creating the plant.",
      "/HydroLodge/GetUserUnitPlants"
    );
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
      return LogError(
        res,
        "PlantID",
        PlantID,
        400,
        "PlantID is required.",
        "/HydroLodge/UpdateUnitPlantName"
      );
    }

    if (!PlantName || typeof PlantName !== "string" || PlantName.trim() === "") {
      return LogError(
        res,
        "PlantName",
        PlantName,
        400,
        "A valid PlantName is required.",
        "/HydroLodge/UpdateUnitPlantName"
      );
    }

    const existingPlant = await unitPlantRepository.findOne({
      where: {PlantID: PlantID },
      relations: ["unit", "plantType"],
    });

    if (!existingPlant) {
      return LogError(
        res,
        "PlantID",
        PlantID,
        404,
        "Plant not found.",
        "/HydroLodge/UpdateUnitPlantName"
      );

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
    return LogError(
      res,
      "PlantID",
      PlantID,
      500,
      error.message ||"An error occurred while updating the plant name.",
      "/HydroLodge/UpdateUnitPlantName"
    );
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
      return LogError(
        res,
        "PlantID",
        PlantID,
        400,
        "PlantID is required.",
        "/HydroLodge/DeleteUnitPlant"
      );
    }

    const plant = await unitPlantRepository.findOne({
      where: { PlantID: PlantID },
    });

    if (!plant) {
      return LogError(
        res,
        "PlantID",
        PlantID,
        404,
        "Plant not found.",
        "/HydroLodge/DeleteUnitPlant"
      );
    }

    await unitPlantRepository.remove(plant);

    return res.status(204).json({
      message: "Plant deleted successfully.",
    });
  } catch (error) {
    return LogError(
        res,
        "PlantID",
        PlantID,
        500,
        error.message || "An error occurred while deleting the plant.",
        "/HydroLodge/DeleteUnitPlant"
      );
  }
});

module.exports = router;