const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "ErrorLog",
  tableName: "ErrorLogs",
  columns: {
    errorLogID: {
      type: Number,
      primary: true,
      generated: "increment",
    },
    timeOfError: {
      type: "datetime",
      nullable: false,
    },
    errorCode: {
      type: Number,
      nullable: false,
    },
    errorDescription: {
      type: "varchar",
      nullable: false,
    },
  },
  relations: {
    userAccount: {
      type: "many-to-one",
      target: "UserAccount",
      joinColumn: {
        name: "UserAccountID",
      },
      nullable: false,
      onDelete: "NO ACTION",
    },
  },
});

