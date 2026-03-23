export class ErrorLog {
  ErrorLogID: number | null;
  ErrorCode: number;
  ErrorDescription: string;
  TimeOfError: Date;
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