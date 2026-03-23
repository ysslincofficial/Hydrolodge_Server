const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "UserAccount",
  tableName: "UserAccounts",
  columns: {
    userAccountID: {
      type: Number,
      primary: true,
      generated: "increment",
    },
    firstName: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    lastName: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    emailAddress: {
      type: "varchar",
      length: 255,
      unique: true,
      nullable: false,
    },
    accountPassword: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    creationDate: {
      type: "datetime",
      nullable: false,
    },
    lastUpdatedDate: {
      type: "datetime",
      nullable: false,
    },
  },
  relations: {
    units: {
      type: "one-to-many",
      target: "Unit",
      inverseSide: "userAccount",
    },
    userAccountLogs: {
      type: "one-to-many",
      target: "UserAccountLog",
      inverseSide: "userAccount",
    },
    errorLogs: {
      type: "one-to-many",
      target: "ErrorLog",
      inverseSide: "userAccount",
    },
  },
});