import valid from "validator";

export class UserAccount {
    userAccountID: number| null
    firstName: string;
    lastName: string;
    emailAddress: string;
    accountPassword: string;
    creationDate: Date;
    lastUpdatedDate: Date;

    constructor(
        userAccountID: number | null = null,
        firstName: string,
        lastName: string,
        emailAddress: string,
        accountPassword: string,
        creationDate = new Date(),
        lastUpdatedDate = new Date()
    ) {

        if (firstName == null) {
            throw new Error("A first name is required");
        }

        if (lastName == null) {
            throw new Error("A last name is required");
        }

        if ( emailAddress == null || !valid.isEmail(emailAddress)) {
            throw new Error("A valid email address is required");
        }

        if (accountPassword == null) {
            throw new Error("A password is required");
        }

        if (userAccountID !== null && !Number.isInteger(userAccountID)) {
            throw new Error("userAccountID must be an integer");
        }

        if (!(creationDate instanceof Date) || isNaN(creationDate.getTime())) {
            throw new Error("creationDate must be a valid Date");
        }

        if (!(lastUpdatedDate instanceof Date) || isNaN(lastUpdatedDate.getTime())) {
            throw new Error("lastUpdatedDate must be a valid Date");
        }


        this.userAccountID = userAccountID;
        this.firstName = firstName;
        this.lastName = lastName;
        this.emailAddress = emailAddress;
        this.accountPassword = accountPassword;
        this.creationDate = creationDate;
        this.lastUpdatedDate = lastUpdatedDate;
    }

}

