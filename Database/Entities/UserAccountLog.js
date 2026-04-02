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
    DataValue: {
      type: "varchar",
      nullable: true,
    },
    PreviousValue: {
      type: "varchar",
      nullable: true,
    },
    UpdatedValue: {
      type: "varchar",
      nullable: true,
    },
    CreationDate: {
      type: "datetime",
      nullable: false,
    },
  },
});