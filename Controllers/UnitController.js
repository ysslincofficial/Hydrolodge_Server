const express = require("express");
const router = express.Router();

const AppDataSource = require("../Database/DatabaseCreation");
const Unit = require("../Database/Entities/Unit");


const { SensorDataMethods } = require("../Logic/SensorData");

// POST /HydroLodge/newUnit
// expected parameters: int userAccountId, string unitName in body
// returns the created unit object, or error
router.post("/HydroLodge/newUnit", async (req, res) => {
  try {
    const unitRepository = AppDataSource.getRepository(Unit);

    const {
      unitID,
      creationDate,
      ...unitData
    } = req.body;

    const unitCreationDate = new Date();

    const newUnit = unitRepository.create({
      ...unitData,
      creationDate: unitCreationDate,
    });

    const savedUnit = await unitRepository.save(newUnit);

    return res.status(200).json(savedUnit);

  } catch (error) {
    console.error("Error creating unit:", error);

    return res.status(500).json({
      message: "An error occurred while creating the unit.",
      error: error.message,
    });
  }
});

// GET /HydroLodge/GetUnit
// expected parameter: int UnitId in body
// returns a unit object from database with matching UnitId, or error
router.get("/HydroLodge/GetUnit", async (req, res) => {
  try {
    const unitRepository = AppDataSource.getRepository(Unit);
    const { UnitId } = req.body;

    if (UnitId === undefined || UnitId === null) {
      return res.status(400).json({
        message: "UnitId is required in the request body.",
      });
    }

    const unit = await unitRepository.findOne({
      where: { unitID: UnitId },
    });

    if (!unit) {
      return res.status(404).json({
        message: "UnitId does not exist in database",
      });
    }

    return res.json(unit);

  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while retrieving the unit.",
      error: error.message,
    });
  }
});

// GET /HydroLodge/GetUserUnits
// expected parameter: int UserAccountId in body
// returns an array of unit objects from database with matching UserAccountId, or error
router.get("/HydroLodge/GetUserUnits", async (req, res) => {
  try {
    const unitRepository = AppDataSource.getRepository(Unit);
    const { UserAccountId } = req.body;

    if (UserAccountId === undefined || UserAccountId === null) {
      return res.status(400).json({
        message: "a UserAccountId is required in the request body.",
      });
    }

    const unit = await unitRepository.findAll({
      where: { userAccountId: UserAccountId },
    });

    if (!unit) {
      return res.status(404).json({
        message: "A matching UserAccountId does not exist in database",
      });
    }

    return res.json(unit);

  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while retrieving the unit.",
      error: error.message,
    });
  }
});

// PUT /HydroLodge/UpdateUnitName
//expected parameters: int unitID, string unitName in body
//returns updated unit object with new name, or error
router.put("/HydroLodge/UpdateUnitName", async (req, res) => {
  try {
    const unitRepository = AppDataSource.getRepository(Unit);
    const { unitID, unitName } = req.body;

    if (unitID === undefined || unitID === null) {
      return res.status(400).json({
        message: "unitID is required in the request body.",
      });
    }

    if (!unitName || typeof unitName !== "string") {
      return res.status(400).json({
        message: "A valid unitName is required in the request body.",
      });
    }

    const existingUnit = await unitRepository.findOne({
      where: { unitID: unitID },
    });

    if (!existingUnit) {
      return res.status(404).json({
        message: "UnitId does not exist in database",
      });
    }

    existingUnit.unitName = unitName;

    const updatedUnit = await unitRepository.save(existingUnit);

    return res.status(200).json(updatedUnit);

  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while updating the unit name.",
      error: error.message,
    });
  }
});

// DELETE /HydroLodge/DeleteUnit
// expected parameter: int UnitId in body
// returns a 200 status with success message if deletion successful, or error 
router.delete("/HydroLodge/DeleteUnit", async (req, res) => {
  try {
    const unitRepository = AppDataSource.getRepository(Unit);
    const { UnitId } = req.body;

    if (UnitId === undefined || UnitId === null) {
      return res.status(400).json({
        message: "UnitId is required in the request body.",
      });
    }

    const unit = await unitRepository.findOne({
      where: { unitID: UnitId },
    });

    if (!unit) {
      return res.status(404).json({
        message: "No matching Unit was found.",
      });
    }

    await unitRepository.remove(unit);

    return res.status(200).json({
      message: "Unit deleted successfully.",
    });

  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while deleting the unit.",
      error: error.message,
    });
  }
});

// GET /HydroLodge/UnitSensorData
// expected parameter: SensorData object in body, or null
// returns a SensorData object, or error
router.get("/HydroLodge/UnitSensorData", async (req, res) => {
  try {
    const { SensorData,UnitId } = req.body;

    if ((SensorData != undefined || SensorData != null) && (SensorData.unitID != UnitId)) {
      SensorData = null;
    } 

    const generatedData = SensorDataMethods.GenerateSensorData(SensorData, UnitId);

    return res.status(200).json(generatedData);



  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while deleting the unit.",
      error: error.message,
    });
  }
});

module.exports = router;