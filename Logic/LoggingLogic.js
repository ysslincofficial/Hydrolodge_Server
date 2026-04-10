const ErrorLog = require("../Database//Entities/ErrorLog");
const UserAccount = require("../Database//Entities/UserAccount");
const UserAccountLog = require("../Database//Entities/UserAccountLog");
const AppDataSource = require("../Database/DatabaseCreation");

validErrorCodes = [400, 401, 403, 404, 500];

//logic used to update the time when an account is updated and log the change in the UserAccountLog table
async function LogUserAccountAction(dataValue, userAccountID, previousValue, updatedValue) {
  const userAccountLogRepo = AppDataSource.getRepository(UserAccountLog);
  const userAccountRepository = AppDataSource.getRepository(UserAccount);

  console.log(userAccountID)

  if (dataValue != "UserAccount Deleted" ){
      // Get existing user
    const existingUser = await userAccountRepository.findOne({
      where: { UserAccountID: userAccountID },
    });

    existingUser.LastUpdatedDate = new Date();
    await userAccountRepository.save(existingUser);
  }

  await userAccountLogRepo.save({
    DataValue: dataValue,
    UserAccountID: userAccountID,
    PreviousValue: previousValue,
    UpdatedValue: updatedValue,
    CreationDate: new Date(),
  });
}

// logic for logging erros in the error log table, with some temporary logic for getting user account id as the 
// JWT token system is yet to be implemented
async function LogError(res, ProvidedIDType, ID, ErrorID, ErrorDescription, Route) {
    const errorLogRepo = AppDataSource.getRepository(ErrorLog);

    if (
        ErrorID === undefined ||
        ErrorID === null ||
        !Number.isInteger(ErrorID) ||
        !validErrorCodes.includes(ErrorID)
    ) {
        return res.status(500).json({
            message: "ErrorID is invalid.",
        });
    }

    if (
        ErrorDescription === undefined ||
        ErrorDescription === null ||
        typeof ErrorDescription !== "string" ||
        ErrorDescription.trim() === ""
    ) {
        return res.status(500).json({
            message: "ErrorDescription is required.",
        });
    }

    let userAccountID = null;

    try {
        if (ID !== undefined && ID !== null && Number.isInteger(ID) && ID >= 1) {
            switch (ProvidedIDType) {
                case "UnitID":
                    userAccountID = await GetUserAccountIdFromUnit(ID);
                    break;
                case "UserAccountID":
                    userAccountID = await GetUserAccountId(ID);
                    break;
                case "PlantID":
                    userAccountID = await GetUserAccountIdFromUnitPlant(ID);
                    break;
                default:
                    break;
            }
        }

        const newErrorLog = errorLogRepo.create({
            TimeOfError: new Date(),
            ErrorCode: ErrorID,
            ErrorDescription: ErrorDescription,
            UserAccountID: userAccountID,
            Route: Route
        });

        await errorLogRepo.save(newErrorLog);

        return res.status(ErrorID).json({
            message: ErrorDescription,
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to log error.",
            error: error.message,
        });
    }
}


async function GetUserAccountId( userAccountID) {

  console.log("GetUserAccountId called with userAccountID:", userAccountID);
  if (!Number.isInteger(userAccountID) || userAccountID < 1) {
    throw new Error("Invalid UserAccountID");
  }

  const userAccountRepository = AppDataSource.getRepository("UserAccount");

  const user = await userAccountRepository.findOne({
    where: { UserAccountID: userAccountID }
  });

  if (!user) {
    return -1;
  }

  return user.UserAccountID;
}

async function GetUserAccountIdFromUnit(unitID) {

  if (!Number.isInteger(unitID) || unitID < 1) {
    throw new Error("Invalid UnitID");
  }

  const unitRepository = AppDataSource.getRepository("Unit");

  const unit = await unitRepository.findOne({
    where: { UnitID: unitID },
    relations: ["userAccount"],
  });

  if (!unit) {
    return -2;
  }

  if (!unit.userAccount) {
    throw new Error("Unit has no associated UserAccount");
  }

  return unit.userAccount.UserAccountID;
}

async function GetUserAccountIdFromUnitPlant(plantID) {
  if (!Number.isInteger(plantID) || plantID < 1) {
    throw new Error("Invalid PlantID");
  }

  const unitPlantRepository = AppDataSource.getRepository("UnitPlant");

  const unitPlant = await unitPlantRepository.findOne({
    where: { PlantID: plantID },
    relations: ["unit", "unit.userAccount"],
  });

  if (!unitPlant) {
    throw new Error("UnitPlant not found");
  }

  if (!unitPlant.unit) {
    throw new Error("UnitPlant has no associated Unit");
  }

  if (!unitPlant.unit.userAccount) {
    throw new Error("UnitPlant has no associated UserAccount");
  }

  return unitPlant.unit.userAccount.UserAccountID;
}

module.exports = {
    LogError, LogUserAccountAction
}