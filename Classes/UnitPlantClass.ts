export class UnitPlant {
  unitID: number;
  plantName: string;
  plantTypeID: number;
  plantID: number | null;
  creationDate: Date;
  growthStageID: number;

  constructor(
    unitID: number,
    plantName: string,
    plantTypeID: number,
    plantID: number | null = null,
    creationDate: Date = new Date()
  ) {

    if (!plantTypeID) {
      throw new Error("A plantTypeID is required");
    }

    if (!plantName) {
      throw new Error("A plantName is required");
    }

    if (unitID == null) {
      throw new Error("A unitID is required");
    }

    if (!Number.isInteger(unitID)) {
      throw new Error("unitID must be an integer");
    }

    if (!Number.isInteger(plantTypeID)) {
      throw new Error("plantTypeID must be an integer");
    }

    if (plantID !== null && !Number.isInteger(plantID)) {
      throw new Error("plantID must be an integer");
    }

    if (!(creationDate instanceof Date) || isNaN(creationDate.getTime())) {
      throw new Error("creationDate must be a valid Date");
    }

    this.unitID = unitID;
    this.plantName = plantName;
    this.plantTypeID = plantTypeID;
    this.plantID = plantID;
    this.creationDate = creationDate;
    this.growthStageID = 1;
  }
}