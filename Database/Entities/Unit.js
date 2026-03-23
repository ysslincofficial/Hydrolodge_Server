const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Unit",
  tableName: "Units",
  columns: {
    unitID: {
      type: Number,
      primary: true,
      generated: "increment",
    },
    unitName: {
      type: "varchar",
      length: 255,
      nullable: false,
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
      nullable: true,
      onDelete: "NO ACTION",
    },
    unitPlants: {
      type: "one-to-many",
      target: "UnitPlant",
      inverseSide: "unit",
    },
  },
});