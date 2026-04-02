const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "UserAccount",
  tableName: "UserAccounts",
  columns: {
    UserAccountID: {
      type: Number,
      primary: true,
      generated: "increment",
    },
    FirstName: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    LastName: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    EmailAddress: {
      type: "varchar",
      length: 255,
      unique: true,
      nullable: false,
    },
    AccountPassword: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    CreationDate: {
      type: "datetime",
      nullable: false,
    },
    LastUpdatedDate: {
      type: "datetime",
      nullable: false,
    },
  },
  relations: {
    units: {
      type: "one-to-many",
      target: "Unit",
      inverseSide: "userAccount",
    }
  }
});