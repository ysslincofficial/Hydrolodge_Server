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
});

