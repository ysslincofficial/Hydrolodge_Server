/**
 * Represents a plant unit in a planting system.
 * This class manages the properties and validation of plant units.
 */
export class UnitPlant {
  unitID: number; // Unique identifier for the unit
  plantName: string; // Name of the plant
  plantTypeID: number; // Type identifier for the plant
  plantID: number | null; // Specific identifier for the plant instance, can be null
  creationDate: Date; // Date when the plant unit was created
  growthStageID: number; // Current growth stage of the plant, defaults to 1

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