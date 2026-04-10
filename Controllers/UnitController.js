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

    const { unitID, creationDate, UserAccountID,UnitName, ...unitData } = req.body;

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
      "An error occurred while creating the unit.",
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
      return res.status(400).json({
        message: "UnitID is required as a request parameter.",
      });
    }

    const unit = await unitRepository.findOne({
      where: { UnitID: UnitID },
    });

    if (!unit) {
      return res.status(404).json({
        message: "UnitID does not exist in database",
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
// expected parameter: int UserAccountId in Url
// returns an array of unit objects from database with matching UserAccountId, or error
router.get("/HydroLodge/GetUserUnits/:UserAccountID", async (req, res) => {
  try {
    const unitRepository = AppDataSource.getRepository(Unit);
    const { UserAccountID } = req.body;

    if (UserAccountID === undefined || UserAccountID === null) {
      return res.status(400).json({
        message: "a UserAccountID is required as a request parameter.",
      });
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
    return res.status(500).json({
      message: "An error occurred while retrieving the unit.",
      error: error.message,
    });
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
      return res.status(400).json({
        message: "UnitID is required in the request body.",
      });
    }

    if (!UnitName || typeof UnitName !== "string") {
      return res.status(400).json({
        message: "A valid UnitName is required in the request body.",
      });
    }

    const existingUnit = await unitRepository.findOne({
      where: { UnitID: UnitID },
    });

    if (!existingUnit) {
      return res.status(404).json({
        message: "UnitID does not exist in database",
      });
    }

    existingUnit.UnitName = UnitName;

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
    const { UnitID } = req.body;

    if (UnitID === undefined || UnitID === null) {
      return res.status(400).json({
        message: "UnitID is required in the request body.",
      });
    }

    const unit = await unitRepository.findOne({
      where: { UnitID: UnitID },
    });

    if (!unit) {
      return res.status(404).json({
        message: "No matching Unit was found.",
      });
    }

    await unitRepository.remove(unit);

    return res.status(204).json({
      message: "Unit deleted successfully.",
    });

  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while deleting the unit.",
      error: error.message,
    });
  }
});

// POST /HydroLodge/UnitSensorData
// expected parameter: SensorData object, or null, and int UnitID in body
// returns a SensorData object, or error
router.post("/HydroLodge/UnitSensorData", async (req, res) => {
  try {
    const { SensorData, UnitID } = req.body || {};

    if (UnitID == null) {
      return res.status(400).json({
        message: "UnitID is required.",
      });
    }

    console.log("Received SensorData:", SensorData);

    if (SensorData != null && SensorData.UnitID != null && SensorData.UnitID !== UnitID) {
      return res.status(400).json({
        message: "UnitID provided in body does not match UnitID in SensorData object.",
      });
    }

    const generatedData = await SensorDataMethods.GenerateSensorData(SensorData, UnitID);

    console.log("Generated Sensor Data:", generatedData);

    return res.status(201).json(generatedData);
  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while trying to get the unit's sensor data.",
      error: error.message,
    });
  }
});

module.exports = router;