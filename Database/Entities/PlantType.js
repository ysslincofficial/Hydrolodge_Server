const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "PlantType",
  tableName: "PlantTypes",
  columns: {
    plantTypeID: {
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
    growthStage: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    plantDescriptionme: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    plantEducationalInfo: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
  },
  relations: {
    unitPlants: {
      type: "one-to-many",
      target: "UnitPlant",
      inverseSide: "plantType",
    },
  },
});