class UnitPlant {
  constructor( unitID, plantName, plantTypeID,  plantID= null, creationDate = new Date()) {
    
    // prevent null values for creation date, null values and 
    if (!plantTypeID) {
      throw new Error("A plantTypeID is required", { statusCode: 400 });
    }

    // prevent null values for creation date, null values and 
    if (!plantName) {
      throw new Error("A plantName is required", { statusCode: 400 });
    }

    if (!unitID == null) {
      throw new Error("A userAccountID is required", { statusCode: 400 });
    }

    // checks for invalid values inputted into constructor
    // have to manually check as Javascript does not enforce variable types
    if (!Number.isInteger(unitID)) {
      throw new Error("unitID must be an integer", { statusCode: 400 });
    }

    if (!Number.isInteger(plantTypeID)) {
      throw new Error("plantTypeID must be an integer", { statusCode: 400 });
    }

    if (!Number.isInteger(plantID) && plantID != null) {
      throw new Error("Inputted plantID must be an integer", { statusCode: 400 });
    }

    //this is subject to change based on compatability with sql datetime
    if (!(creationDate instanceof Date) || isNaN(creationDate.getTime())) {
      throw new Error("creationDate must be a valid Date",{ statusCode: 400 });
    }

    this.unitID = unitID;
    this.unitName = unitName;
    this.creationDate = creationDate;
    this.plantTypeID = plantTypeID;
    this.plantID = plantID;
  }
}