/**
 * Represents a Unit with various properties and validation
 */
export class Unit {
  unitID: number | null;      // Unique identifier for the unit, can be null when creating a new unit
  unitName: string;           // Name of the unit, required field
  creationDate: Date;        // Date when the unit was created
  userAccountID: number;      // ID of the user account associated with the unit

  constructor(
    unitName: string,
    userAccountID: number,
    unitID: number | null = null,
    creationDate: Date = new Date()
  ) {

    if (!unitName) {
      throw new Error("unitName is required");
    }

    if (userAccountID == null || !Number.isInteger(userAccountID)) {
      throw new Error("userAccountID mut not be null and must be an integer");
    }

    if (unitID !== null && !Number.isInteger(unitID)) {
      throw new Error("unitID must be an integer");
    }

    if (!(creationDate instanceof Date) || isNaN(creationDate.getTime())) {
      throw new Error("creationDate must be a valid Date");
    }

    this.unitID = unitID;
    this.unitName = unitName;
    this.creationDate = creationDate;
    this.userAccountID = userAccountID;
  }
}