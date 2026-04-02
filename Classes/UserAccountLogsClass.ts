/**
 * Represents a log entry for user account changes.
 * This class stores information about modifications made to user account data.
 */
export class UserAccountLog {
    /**
     * Unique identifier for the user account
     */
    userAccountID: number;
    /**
     * Unique identifier for the log entry
     */
    entryID: number;
    /**
     * Current value of the account data
     */
    dataValue: string;
    /**
     * Previous value of the account data before modification (optional)
     */
    previousValue: string | null;
    /**
     * Updated value of the account data after modification (optional)
     */
    updatedValue: string | null;
    /**
     * Date and time when the log entry was created
     */
    creationDate: Date;

    constructor(
        userAccountID: number,
        entryID: number,
        dataValue: string,
        previousValue: string | null,
        updatedValue: string | null,
        creationDate: Date = new Date()
    ) {

        if (userAccountID == null || !Number.isInteger(userAccountID)) {
            throw new Error("userAccountID must be an integer");
        }

        if (entryID == null || !Number.isInteger(entryID)) {
            throw new Error("entryID must be an integer");
        }
        
        if (!dataValue) {
            throw new Error("dataValue must be a string");
        }

        if (!(creationDate instanceof Date) || isNaN(creationDate.getTime())) {
            throw new Error("creationDate must be a valid Date");
        }


        this.userAccountID = userAccountID;
        this.creationDate = creationDate;
        this.entryID = entryID; 
        this.dataValue = dataValue;
        this.previousValue = previousValue;
        this.updatedValue = updatedValue;
    
    }

}