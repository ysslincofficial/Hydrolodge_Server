const express = require("express");
const router = express.Router();

const AppDataSource = require("../Database/DatabaseCreation");
const Unit = require("../Database/Entities/Unit");
const { SensorDataMethods } = require("../Logic/SensorData");
const { LogError } = require("../Logic/LoggingLogic");

// POST /HydroLodge/newUnit
// expected parameters: int userAccountId, string unitName in body
// returns the created unit object, or error
router.post("/HydroLodge/NewUnit", async (req, res) => {
  try {
    const unitRepository = AppDataSource.getRepository(Unit);
    const userRepository = AppDataSource.getRepository("UserAccount");

    const { unitID, creationDate, UserAccountID, UnitName, ...unitData } = req.body;

    if (!UserAccountID || !Number.isInteger(UserAccountID) || UserAccountID < 1) {
      return LogError(
        res,
        "UserAccountID",
        UserAccountID ?? null,
        400,
        "UserAccountID is required to create a new unit.",
        "/HydroLodge/NewUnit"
      );
    }

    const user = await userRepository.findOne({
      where: { UserAccountID: UserAccountID },
    });

    if (!user) {
      return LogError(
        res,
        "UserAccountID",
        UserAccountID,
        404,
        "UserAccount not found.",
        "/HydroLodge/NewUnit"

      );
    }

    if (
      UnitName === undefined ||
      UnitName === null ||
      typeof UnitName !== "string" ||
      UnitName.trim() === ""
    ) {
      return LogError(
        res,
        "UserAccountID",
        UserAccountID,
        400,
        "A valid UnitName is required.",
        "/HydroLodge/NewUnit"
      );
    }

    const unitCreationDate = new Date();

    const newUnit = unitRepository.create({
      ...unitData,
      UnitName: UnitName.trim(),
      UserAccountID: UserAccountID,
      CreationDate: unitCreationDate,
    });

    const savedUnit = await unitRepository.save(newUnit);

    return res.status(201).json(savedUnit);

  } catch (error) {
    console.error("Error creating unit:", error);

    return LogError(
      res,
      "UserAccountController",
      req.body?.UserAccountID ?? null,
      500,
      error.message || "An error occurred while creating the unit.",
      "/HydroLodge/NewUnit"
    );
  }
});

// GET /HydroLodge/GetUnit/:UnitID
// expected parameter: int UnitID in Url
// returns a unit object from database with matching UnitId, or error
router.get("/HydroLodge/GetUnit/:UnitID", async (req, res) => {
  try {
    const unitRepository = AppDataSource.getRepository(Unit);
    const { UnitID } = req.params;

    if (UnitID === undefined || UnitID === null) {

      return LogError(
        res,
        "UnitID",
        UnitID,
        400,
        "UnitID is required as a request parameter.",
        "/HydroLodge/GetUnit"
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
        "UnitID does not exist in database",
        "/HydroLodge/GetUnit"
      );

    }

    return res.json(unit);

  } catch (error) {
    return LogError(
      res,
      "UserAccountController",
      req.body?.UnitID ?? null,
      500,
      error.message || "An error occurred while retrieving the unit.",
      "/HydroLodge/GetUnit"
    );
  }
});

// GET /HydroLodge/GetUserUnits
// expected parameter: int UserAccountId in Url
// returns an array of unit objects from database with matching UserAccountId, or error
router.get("/HydroLodge/GetUserUnits/:UserAccountID", async (req, res) => {
  try {
    const unitRepository = AppDataSource.getRepository(Unit);
    const { UserAccountID } = req.params;

    if (UserAccountID === undefined || UserAccountID === null) {

      return LogError(
        res,
        "UserAccountID",
        UserAccountID,
        400,
        "UserAccountID is required as a request parameter.",
        "/HydroLodge/GetUserUnits"
      );
    }

    const units = await unitRepository.find({
      where: {
        userAccount: {
          UserAccountID: UserAccountID,
        },
      }
    });

    return res.status(200).json(units);

  } catch (error) {
    return LogError(
      res,
      "UserAccountController",
      req.body?.UserAccountID ?? null,
      500,
      error.message || "An error occurred while retrieving the unit.",
      "/HydroLodge/GetUserUnits"
    );
  }
});;

// PUT /HydroLodge/UpdateUnitName
//expected parameters: int UnitID, string UnitName in body
//returns updated unit object with new name, or error
router.put("/HydroLodge/UpdateUnitName", async (req, res) => {
  try {
    const unitRepository = AppDataSource.getRepository(Unit);
    const { UnitID, UnitName } = req.body;

    if (UnitID === undefined || UnitID === null) {
      return LogError(
        res,
        "UnitID",
        UnitID,
        400,
        "UnitID is required in the request body.",
        "/HydroLodge/UpdateUnitName"
      );
    }

    if (!UnitName || typeof UnitName !== "string") {
            return LogError(
        res,
        "UnitID",
        UnitID,
        400,
        "A valid UnitName is required in the request body.",
        "/HydroLodge/UpdateUnitName"
      );
    }

    const existingUnit = await unitRepository.findOne({
      where: { UnitID: UnitID },
    });
    
    if (!existingUnit) {
      return LogError(
        res,
        "UnitID",
        UnitID,
        404,
        "UnitID does not exist in database",
        "/HydroLodge/UpdateUnitName"
      );
    }

    existingUnit.UnitName = UnitName;

    const updatedUnit = await unitRepository.save(existingUnit);

    return res.status(200).json(updatedUnit);

  } catch (error) {
   return LogError(
      res,
      "UserAccountController",
      req.body?.UnitID ?? null,
      500,
      error.message || "An error occurred while retrieving the unit.",
      "/HydroLodge/GetUnit"
    );
  }
});

// DELETE /HydroLodge/DeleteUnit
// expected parameter: int UnitId in body
// returns a 200 status with success message if deletion successful, or error 
router.delete("/HydroLodge/DeleteUnit", async (req, res) => {
  try {
    const unitRepository = AppDataSource.getRepository(Unit);
    const { UnitID } = req.body;

    if (UnitID === undefined || UnitID === null) {
      return LogError(
        res,
        "UnitID",
        UnitID,
        400,
        "UnitID is required in the request body.",
        "/HydroLodge/DeleteUnit"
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
        "No matching Unit was found.",
        "/HydroLodge/DeleteUnit"
      );
    }

    await unitRepository.remove(unit);

    return res.status(204).json({
      message: "Unit deleted successfully.",
    });

  } catch (error) {
    return LogError(
      res,
      "UnitController",
      req.body?.UnitID ?? null,
      500,
      error.message || "An error occurred while deleting the unit.",
      "/HydroLodge/DeleteUnit"
    );
  }
});

// POST /HydroLodge/UnitSensorData
// expected parameter: SensorData object, or null, and int UnitID in body
// returns a SensorData object, or error
router.post("/HydroLodge/UnitSensorData", async (req, res) => {
  try {
    const { SensorData, UnitID } = req.body || {};

    if (UnitID == null) {
      return LogError(
        res,
        "UnitID",
        UnitID,
        400,
        "UnitID is required.",
        "/HydroLodge/UnitSensorData"
      );
    }

    console.log("Received SensorData:", SensorData);

    if (SensorData != null && SensorData.UnitID != null && SensorData.UnitID !== UnitID) {
      return LogError(
        res,
        "UnitID",
        UnitID,
        400,
        "UnitID provided in body does not match UnitID in SensorData object.",
        "/HydroLodge/UnitSensorData"
      );
    }

    const generatedData = await SensorDataMethods.GenerateSensorData(SensorData, UnitID);

    console.log("Generated Sensor Data:", generatedData);

    return res.status(201).json(generatedData);
  } catch (error) {
    return LogError(
      res,
      "UnitController",
      req.body?.UnitID ?? null,
      500,
      error.message || "An error occurred while trying to get the unit's sensor data.",
      "/HydroLodge/UnitSensorData"
    );
  }
});

module.exports = router;