const express = require("express");
const router = express.Router();

const AppDataSource = require("../Database/DatabaseCreation");
const UserAccount = require("../Database//Entities/UserAccount");

// POST /HydroLodge/newUser
// expected parameters: int userAccountId, string username, string email in body
// returns the created userAccount object, or error
router.post("/HydroLodge/newUser", async (req, res) => {
  try {
    const userAccountRepository = AppDataSource.getRepository(UserAccount);

    const {
      userAccountID,
      creationDate,
      lastUpdatedDate,
      ...userData
    } = req.body;

    const accountCreationDate = new Date();

    const newUser = userAccountRepository.create({
      ...userData,
      creationDate: accountCreationDate,
      lastUpdatedDate: accountCreationDate,
    });

    const savedUser = await userAccountRepository.save(newUser);

    return res.status(200).json(savedUser);

  } catch (error) {
    console.error("Error creating user account:", error);

    return res.status(500).json({
      message: "An error occurred while creating the user account.",
      error: error.message,
    });
  }
});

// GET /HydroLodge/GetUserAccount
// expected parameter: int UserAccountId in body
// returns a userAccount object from database with matching UserAccountId, or error
router.get("/HydroLodge/GetUserAccount", async (req, res) => {
  try {
    const userAccountRepository = AppDataSource.getRepository(UserAccount);
    const { UserAccountId } = req.body;

    if (UserAccountId === undefined || UserAccountId === null) {

      return res.status(400).json({
        message: "UserAccountId is required in the request body.",
      });
    }

    const user = await userAccountRepository.findOne({
      where: { userAccountID: UserAccountId },
    });

    if (!user) {
      return res.status(404).json({
        message: "UserAccountId does not exist in database",
      });
    }

    return res.json(user);
  } catch (error) {

    return res.status(500).json({
      message: "An error occurred while retrieving the user account.",
      error: error.message,
    });
  }
});

// PUT /HydroLodge/UpdateUserAccount
// expected parameter: UserAccount object in body (must include userAccountID, other fields optional)
// returns updated UserAccount object, or error
router.put("/HydroLodge/UpdateUserAccount", async (req, res) => {
  try {
    const userAccountRepository = AppDataSource.getRepository(UserAccount);

    const updatedUser = req.body;

    // Validate input
    if (!updatedUser || !updatedUser.userAccountID) {
      return res.status(400).json({
        message: "A valid UserAccount object with userAccountID is required in the request body.",
      });
    }

    // Check if user exists
    const existingUser = await userAccountRepository.findOne({
      where: { userAccountID: updatedUser.userAccountID },
    });

    if (!existingUser) {
      return res.status(404).json({
        message: "UserAccountId does not exist in database",
      });
    }

    // Replace existing values (full overwrite semantics)
    const mergedUser = userAccountRepository.merge(existingUser, updatedUser);

    // Save updated entity
    const result = await userAccountRepository.save(mergedUser);

    return res.status(200).json(result);

  } catch (error) {
    return res.status(500).json({
      message: "An error occurred while updating the user account.",
      error: error.message,
    });
  }
});

// DELETE /HydroLodge/DeleteUserAccount
// expected parameter: int UserAccountId in body
// returns a 200 status with success message if deletion successful, or error
router.delete("/HydroLodge/DeleteUserAccount", async (req, res) => {
  try {
    const userAccountRepository = AppDataSource.getRepository(UserAccount);
    const { UserAccountId } = req.body;

    if (UserAccountId === undefined || UserAccountId === null) {

      return res.status(400).json({
        message: "UserAccountId is required in the request body.",
      });
    }

    const user = await userAccountRepository.findOne({
      where: { userAccountID: UserAccountId },
    });

    if (!user) {

      return res.status(404).json({
        message: "No matching UserAccount was found.",
      });
    }

    await userAccountRepository.remove(user);

    return res.status(201).json({
      message: "UserAccount deleted successfully.",
    });

  } catch (error) {

    return res.status(500).json({
      message: "An error occurred while deleting the user account.",
      error: error.message,
    });
  }
});

module.exports = router;