// UnitPlant.js
const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "UnitPlant",
  tableName: "UnitPlants",
  columns: {
    PlantID: {
      name: "PlantID",
      type: Number,
      primary: true,
      generated: "increment",
    },
    PlantName: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    CreationDate: {
      type: "datetime",
      nullable: false,
    },
    GrowthStageID: {
      type: Number,
      nullable: false,
    },
    PlantTypeID: {
      type: Number,
      nullable: false,
    },
      UnitID: {
      type: Number,
      nullable: false,
    },
  },
  relations: {
    unit: {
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