// UnitPlant.js
const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "UnitPlant",
  tableName: "UnitPlants",
  columns: {
    plantId: {
      name: "PlantId",
      type: Number,
      primary: true,
      generated: "increment",
    },
    plantName: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    creationDate: {
      type: "datetime",
      nullable: false,
    },
    growthStageID: {
      type: Number,
      nullable: false,
    },
  },
  relations: {
    unitId: {
      type: "many-to-one",
      target: "Unit",
      joinColumn: {
        name: "UnitID",
      },
      nullable: false,
      onDelete: "CASCADE",
    },

    plantType: {
      type: "many-to-one",
      target: "PlantType",
      joinColumn: {
        name: "PlantTypeID",
      },
      nullable: false,
      onDelete: "NO ACTION",
    },

  },
});