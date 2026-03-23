const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "UserAccountLog",
  tableName: "UserAccountLogs",
  columns: {
    entryID: {
      type: Number,
      primary: true,
      generated: "increment",
    },
    dataValue: {
      type: "varchar",
      nullable: true,
    },
    previousValue: {
      type: "varchar",
      nullable: true,
    },
    updatedValue: {
      type: "varchar",
      nullable: true,
    },
    creationDate: {
      type: "datetime",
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