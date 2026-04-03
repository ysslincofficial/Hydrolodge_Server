/**
 * Represents an error log entry in the system.
 * This class stores information about errors that occur during application runtime.
 */
export class ErrorLog {
  /**
   * Unique identifier for the error log entry.
   * Can be null when creating a new entry before it's persisted to the database.
   */
  ErrorLogID: number | null;
  /**
   * Error code that identifies the type of error.
   * Must be a valid integer and cannot be null.
   */
  ErrorCode: number;
  /**
   * Detailed description of the error.
   * Provides human-readable information about what went wrong.
   */
  ErrorDescription: string;
  /**
   * Timestamp when the error occurred.
   * Defaults to the current date and time if not specified.
   */
  TimeOfError: Date;
  /**
   * Identifier of the user account associated with the error.
   * Must be a valid integer and cannot be null.
   */
  userAccountID: number;

  constructor(
    ErrorCode: number,
    userAccountID: number,
    ErrorLogID: number | null = null,
    ErrorDescription: string,
    TimeOfError: Date = new Date()
  ) {

    if (ErrorCode == null || !Number.isInteger(ErrorCode)) {
      throw new Error("ErrorCode must not be null and must be an integer");
    }

    if (userAccountID == null || !Number.isInteger(userAccountID)) {
      throw new Error("userAccountID must not be null and must be an integer");
    }

    if (!Number.isInteger(userAccountID)) {
      throw new Error("userAccountID must be an integer");
    }

    if (ErrorLogID !== null && !Number.isInteger(ErrorLogID)) {
      throw new Error("unitID must be an integer");
    }

    if (!(TimeOfError instanceof Date) || isNaN(TimeOfError.getTime())) {
      throw new Error("creationDate must be a valid Date");
    }

    this.ErrorCode = ErrorCode;
    this.ErrorLogID = ErrorLogID;
    this.ErrorDescription = ErrorDescription;
    this.TimeOfError = TimeOfError;
    this.userAccountID = userAccountID;
  }
}