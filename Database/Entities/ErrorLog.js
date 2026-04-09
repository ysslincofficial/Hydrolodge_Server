const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "ErrorLog",
  tableName: "ErrorLogs",
  columns: {
    ErrorLogID: {
      type: Number,
      primary: true,
      generated: "increment",
    },
    UserAccountID: {
      type: Number,
      nullable: true,
    },
    TimeOfError: {
      type: "datetime",
      nullable: false,
    },
    ErrorCode: {
      type: Number,
      nullable: false,
    },
    ErrorDescription: {
      type: "varchar",
      nullable: false,
    },
    Route:{
      type: "varchar",
      nullable: false,
    }
  },
});

