const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "UserAccountLog",
  tableName: "UserAccountLogs",
  columns: {
    EntryID: {
      type: Number,
      primary: true,
      generated: "increment",
    },
    UserAccountID: {
      type: Number,
      nullable: false,
    },
    DataValue: {
      type: "varchar",
      nullable: true,
    },
    PreviousValue: {
      type: "simple-json", // stores JS object as JSON string
      nullable: true,
    },
    UpdatedValue: {
      type: "simple-json", // stores JS object as JSON string
      nullable: true,
    },
    CreationDate: {
      type: "datetime",
      nullable: false,
    },
  },
});