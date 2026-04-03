const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "PlantType",
  tableName: "PlantTypes",
  columns: {
    PlantTypeID: {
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
    GrowthStage: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    PlantDescription: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    PlantEducationalInfo: {
      type: "text",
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