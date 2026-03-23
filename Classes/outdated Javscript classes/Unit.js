/**
 * Represents a Unit with basic properties and validation
 */
class Unit {
  constructor(unitName, userAccountID ,unitID = null, creationDate = new Date()) {

    // prevent null values for creation date, null values and 
    if (!unitName) {
      throw new Error("unitName is required",{ statusCode: 400 });
    }

    if (userAccountID == null) {
      throw new Error("userAccountID is required",{ statusCode: 400 });
    }

    // checks for invalid values inputted into constructor
    // have to manually check as Javascript does not enforce variable types
    if (!Number.isInteger(userAccountID)) {
      throw new Error("userAccountID must be an integer",{ statusCode: 400 });
    }

    if (!Number.isInteger(UnitID) && UnitID != null) {
      throw new Error("Inputted UnitId must be an integer",{ statusCode: 400 });
    }

    //this is subject to change based on compatability with sql datetime
    if (!(creationDate instanceof Date) || isNaN(creationDate.getTime())) {
      throw new Error("creationDate must be a valid Date",{ statusCode: 400 });
    }

    this.unitID = unitID;
    this.unitName = unitName;
    this.creationDate = creationDate;
    this.userAccountID = userAccountID;
  }
}