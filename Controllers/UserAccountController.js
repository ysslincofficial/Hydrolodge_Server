const express = require("express");
const router = express.Router();

const AppDataSource = require("../Database/DatabaseCreation");
const UserAccount = require("../Database//Entities/UserAccount");
const HashingLogic = require("../Logic/PasswordHashing");
const { LogError,LogUserAccountAction } = require("../Logic/LoggingLogic");

/**
 * Maps a user object to a standardized user account response format
 * @param {Object} user - The user object containing account information
 * @returns {Object} - A formatted user account response object
 */
function mapUserAccountResponse(user) {
  return {
    UserAccountID: user.UserAccountID, // Maps the user account ID from the source object
    FirstName: user.FirstName,         // Maps the user's first name from the source object
    LastName: user.LastName,          // Maps the user's last name from the source object
    EmailAddress: user.EmailAddress,   // Maps the user's email address from the source object
  };
}

//TODO: update this call so a unique error is given when an email that already exists is 
// attempted to be used for a new account, currently it just returns a generic 500 error from the database constraints

// POST /HydroLodge/NewUser
// expected parameters: int userAccountId, string username, string email in body
// returns the created userAccount object, or error
router.post("/HydroLodge/NewUser", async (req, res) => {
  try {
    const userAccountRepository = AppDataSource.getRepository(UserAccount);

    const {
      UserAccountID,
      CreationDate,
      LastUpdatedDate,
      ...userData
    } = req.body;

    const accountCreationDate = new Date();

    var newUser = userAccountRepository.create({
      ...userData,
      CreationDate: accountCreationDate,
      LastUpdatedDate: accountCreationDate,
    });

    newUser.AccountPassword = await HashingLogic.HashPassword(newUser.AccountPassword);

    var savedUser = await userAccountRepository.save(newUser);

    savedUser = mapUserAccountResponse(savedUser)

    await LogUserAccountAction(
      savedUser.UserAccountID,
      null,
      savedUser
    );

    return res.status(201).json(savedUser);

  } catch (error) {
     return LogError(
        res,
        null,
        null,
        500,
        "An error occurred while creating the user account..",
        "/HydroLodge/NewUser"
      );
  }
});

// GET /HydroLodge/GetUserAccount/:UserAccountID
// expected parameter: int UserAccountId in Url
// returns a userAccount object from database with matching UserAccountId, or error
router.get("/HydroLodge/GetUserAccount/:UserAccountID", async (req, res) => {
  try {
    const userAccountRepository = AppDataSource.getRepository(UserAccount);
    const { UserAccountID } = req.params;

    if (UserAccountID === undefined || UserAccountID === null || typeof UserAccountID !== "number" || isNaN(UserAccountID)) {

      return LogError(
        res,
        "UserAccountID",
        null,
        400,
        "UserAccountID is required as a request parameter.",
        "/HydroLodge/GetUserAccount"
      );
    }

    var user = await userAccountRepository.findOne({
      where: { UserAccountID: UserAccountID },
    });

    if (!user) {
      return LogError(
        res,
        "UserAccountID",
        UserAccountID,
        404,
        "UserAccountID does not exist in database",
        "/HydroLodge/GetUserAccount"
      );
    }

    return res.json(mapUserAccountResponse(user));
  } catch (error) {

    return LogError(
      res,
      "UserAccountID",
      req.params?.UserAccountID ?? null,
      500,
      error.message || "An error occurred while retrieving the user account.",
      "/HydroLodge/GetUserAccount"
    );
  }
});

// PUT /HydroLodge/UpdateUserAccount
// expected parameter: UserAccount object in body (must include userAccountID, other fields optional)
// returns updated UserAccount object, or error
router.put("/HydroLodge/UpdateUserAccount", async (req, res) => {
  try {
    const userAccountRepository = AppDataSource.getRepository(UserAccount);
    const { UserAccountID, FirstName, LastName, EmailAddress } = req.body || {};

    // Validate UserAccountID
    if (
      UserAccountID === undefined ||
      UserAccountID === null ||
      !Number.isInteger(UserAccountID)
    ) {
      return LogError(
        res,
        "UserAccountID",
        null,
        400,
        "A valid integer UserAccountID is required in the request body.",
        "/HydroLodge/UpdateUserAccount"
      );
    }

    // Get existing user
    const existingUser = await userAccountRepository.findOne({
      where: { UserAccountID: UserAccountID },
    });

    if (!existingUser) {
      return LogError(
        res,
        "UserAccountID",
        UserAccountID,
        404,
        "UserAccountID does not exist in the database.",
        "/HydroLodge/UpdateUserAccount"
      );

    }

    const previousValue = mapUserAccountResponse(existingUser);

    // Require at least one field to update
    if (
      (FirstName === undefined || FirstName === null) &&
      (LastName === undefined || LastName === null) && 
      (EmailAddress === undefined || EmailAddress === null)
    ) {
      return LogError(
        res,
        "UserAccountID",
        UserAccountID,
        400,
        "At least one of FirstName, LastName, or EmailAddress must be provided.",
        "/HydroLodge/UpdateUserAccount"
      );
    }

    // Update FirstName if provided
    if (FirstName !== undefined && FirstName !== null) {
      existingUser.FirstName = FirstName;
    }

    // Update LastName if provided
    if (LastName !== undefined && LastName !== null) {
      existingUser.LastName = LastName;
    }

    // Update EmailAddress if provided
    if (EmailAddress !== undefined && EmailAddress !== null) {
      existingUser.EmailAddress = EmailAddress;
    }

    existingUser.LastUpdatedDate = new Date();

    // Save updated entity
    var updatedUser = await userAccountRepository.save(existingUser);

    updatedUser = mapUserAccountResponse(updatedUser)

    await LogUserAccountAction(
      savedUser.UserAccountID,
      previousValue,
      updatedUser
    );

    return res.status(200).json(updatedUser);
  } catch (error) {
    return LogError(
      res,
      "UserAccountID",
      req.params?.UserAccountID ?? null,
      500,
      error.message || "An error occurred while updating the user account.",
      "/HydroLodge/UpdateUserAccount"
    );
  }
});


// DELETE /HydroLodge/DeleteUserAccount
// expected parameter: int UserAccountId in body
// returns a 200 status with success message if deletion successful, or error
router.delete("/HydroLodge/DeleteUserAccount", async (req, res) => {
  try {
    const userAccountRepository = AppDataSource.getRepository(UserAccount);
    const { UserAccountID } = req.body;

    if (UserAccountID === undefined || UserAccountID === null) {
       return LogError(
        res,
        "UserAccountID",
        UserAccountID,
        404,
        "UserAccountID does not exist in the database.",
        "/HydroLodge/DeleteUserAccount"
      );
    }

    const user = await userAccountRepository.findOne({
      where: { UserAccountID: UserAccountID },
    });

    const previousValue = mapUserAccountResponse(user);

    if (!user) {

      return LogError(
        res,
        "UserAccountID",
        UserAccountID,
        404,
        "No matching UserAccount was found.",
        "/HydroLodge/DeleteUserAccount"
      );
    }

    await userAccountRepository.remove(user);

    await LogUserAccountAction(
      user.UserAccountID,
      previousValue,
      null
    );

    return res.status(204).json({
      message: "UserAccount deleted successfully.",
    });

  } catch (error) {

    return LogError(
      res,
      "UserAccountID",
      req.params?.UserAccountID ?? null,
      500,
      error.message || "An error occurred while deleting the user account.",
      "/HydroLodge/DeleteUserAccount"
    );
  }
});


// PUT /HydroLodge/UpdateUserPassword
// expected parameter: UserAccountID and AccountPassword in body
// returns updated UserAccount object, or error
router.put("/HydroLodge/UpdateUserPassword", async (req, res) => {
  try {
    const userAccountRepository = AppDataSource.getRepository(UserAccount);
    const { UserAccountID, AccountPassword ,newPassword } = req.body || {};

    // Validate UserAccountID
    if (
      UserAccountID === undefined ||
      UserAccountID === null ||
      !Number.isInteger(UserAccountID)
    ) {
      return LogError(
        res,
        "UserAccountID",
        UserAccountID,
        400,
        "A valid integer UserAccountID is required in the request body.",
        "/HydroLodge/UpdateUserPassword"
      );
    }

    // Validate AccountPassword
    if (
      AccountPassword === undefined ||
      AccountPassword === null ||
      typeof AccountPassword !== "string" ||
      AccountPassword.trim().length < 6
    ) {
      return LogError(
        res,
        "UserAccountID",
        UserAccountID,
        400,
        "A valid AccountPassword must be provided (minimum 6 characters).",
        "/HydroLodge/UpdateUserPassword"
      );

    }

        // Validate newPassword
    if (
      newPassword === undefined ||
      newPassword === null ||
      typeof newPassword !== "string" ||
      newPassword.trim().length < 6
    ) {
      return res.status(400).json({
        message: "A valid newPassword must be provided (minimum 6 characters).",
      });
    }

    // Get existing user
    const existingUser = await userAccountRepository.findOne({
      where: { UserAccountID: UserAccountID },
    });

    const previousValue = mapUserAccountResponse(existingUser);

    if (!existingUser) {
      return LogError(
        res,
        "UserAccountID",
        UserAccountID,
        404,
        "Unable to find user account.",
        "/HydroLodge/UpdateUserPassword"
      );
    }

    if (AccountPassword === newPassword) {
      return LogError(
        res,
        "UserAccountID",
        UserAccountID,
        400,
        "New password must be different from the current password.",
        "/HydroLodge/UpdateUserPassword"
      );
    }

    // Check current password
    const isPasswordValid = await HashingLogic.VerifyPassword(AccountPassword, existingUser.AccountPassword);

    if (!isPasswordValid) {
      return LogError(
        res,
        "UserAccountID",
        UserAccountID,
        404,
        "Invalid current password.",
        "/HydroLodge/UpdateUserPassword"
      );
    }

    existingUser.LastUpdatedDate = new Date();

    // Update password
    existingUser.AccountPassword = await HashingLogic.HashPassword(newPassword);

    // Save updated entity
    const updatedUser = await userAccountRepository.save(existingUser);
    const responseUser =  { UserAccountID: updatedUser.UserAccountID,};

    //userAccount log where new value is new password and previous value is the old password, both hashed for security
    await LogUserAccountAction(
      updatedUser.UserAccountID,
      previousValue,
      mapUserAccountResponse(updatedUser)
    );


    return res.status(200).json(responseUser);
  } catch (error) {
    return LogError(
      res,
      "UserAccountID",
      UserAccountID,
      500,
      error.message || "An error occurred while updating the password.",
      "/HydroLodge/UpdateUserPassword"
    );
  }
});


// POST /HydroLodge/Login
// expected parameter: UserAccountID and AccountPassword in body
// returns updated UserAccount object, or error
router.post("/HydroLodge/Login", async (req, res) => {
  try {
    const userAccountRepository = AppDataSource.getRepository(UserAccount);
    const { EmailAddress, AccountPassword } = req.body || {};

    // Validate EmailAddress
    if (
      EmailAddress === undefined ||
      EmailAddress === null ||
      typeof EmailAddress !== "string" ||
      EmailAddress.trim().length === 0
    ) {
      return res.status(400).json({
        message: "Please enter a valid email address.",
      });
    }

    //console.log("Login attempt for email:", EmailAddress);

    // Validate AccountPassword
    if (
      AccountPassword === undefined ||
      AccountPassword === null 
    ) {
      return res.status(400).json({
        message: "Please enter a valid password",
      });
    }

    //console.log("Password provided:", AccountPassword);

    // Get existing user
    const existingUser = await userAccountRepository.findOne({
      where: { EmailAddress: EmailAddress },
    });

    if (!existingUser) {
      return res.status(404).json({
        message: "Invalid Email Address or password.",
      });
    }

    //console.log("User found for email:", EmailAddress);
    //console.log("Stored hashed password:", existingUser.AccountPassword);
    //console.log("User account ID:", existingUser.UserAccountID);

    // Check password
    const isPasswordValid = await HashingLogic.VerifyPassword(AccountPassword, existingUser.AccountPassword);

    if (!isPasswordValid) {
      return res.status(404).json({
        message: "Invalid Email Address or password.",
      });
    }

    //console.log("Password valid for user:", EmailAddress, " return: ", isPasswordValid);

    const responseUser =  { UserAccountID: existingUser.UserAccountID,};
    return res.status(201).json(responseUser);

  } catch (error) {

    return res.status(500).json({
      message: "Invalid Email Address or password.",
      error: error.message,
    });
  }
});



module.exports = router;

