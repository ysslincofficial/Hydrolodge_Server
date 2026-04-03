import { GrowthStage } from "./GrowthStageClass";

/**
 * Represents a type of plant with its characteristics and information.
 */
export class PlantType {
  // Unique identifier for the plant type
  plantTypeID: number;
  // Name of the plant
  plantName: string;
  // Current growth stage of the plant
  growthStage: GrowthStage;
  // Description of the plant
  plantDescription: string;
  // Educational information about the plant
  plantEducationalInfo: string;

  // Date when the plant type was created
  creationDate: Date;

  constructor(
    plantTypeID: number,
    plantName: string,
    growthStage: GrowthStage,
    plantDescription: string,
    plantEducationalInfo: string,
    creationDate: Date = new Date()
  ) {


    if (!growthStage) {
      throw new Error("A growthStage is required");
    }

   if (!plantDescription) {
      throw new Error("A plantDescription is required");
    }

    if (!plantEducationalInfo) {
      throw new Error("A plantEducationalInfo is required");
    }

    if (!plantName) {
      throw new Error("A plantName is required");
    }

    if (plantTypeID !== null && !Number.isInteger(plantTypeID)) {
      throw new Error("plantTypeID must not be null and must be an integer");
    }

    if (!(creationDate instanceof Date) || isNaN(creationDate.getTime())) {
      throw new Error("creationDate must be a valid Date");
    }

    this.plantName = plantName;
    this.plantTypeID = plantTypeID;
    this.growthStage = growthStage
    this.plantDescription = plantDescription;
    this.plantEducationalInfo = plantEducationalInfo;
    this.creationDate = creationDate;
  }
}