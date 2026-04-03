const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Unit",
  tableName: "Units",
  columns: {
    UnitID: {
      type: Number,
      primary: true,
      generated: "increment",
    },
    UnitName: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    CreationDate: {
      type: "datetime",
      nullable: false,
    },
      UserAccountID: {
      type: Number,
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
      nullable: true,
      onDelete: "CASCADE",
    },
    unitPlants: {
      type: "one-to-many",
      target: "UnitPlant",
      inverseSide: "unit",
    },
  },
});