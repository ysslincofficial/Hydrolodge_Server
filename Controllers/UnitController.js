const express = require("express");
const router = express.Router();

const AppDataSource = require("../Database/DatabaseCreation");
const Unit = require("../Database/Entities/Unit");

// POST /HydroLodge/newUnit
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
router.get("/HydroLodge/GetUnit", async (req, res) => {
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

module.exports = router;