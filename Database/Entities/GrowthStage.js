// GrowthStage.js
const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "GrowthStage",
  tableName: "GrowthStages",
  columns: {
    growthStageID: {
      name: "GrowthStageID",
      type: Number,
      primary: true,
      generated: "increment",
    },
    stageName: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    stageDescription: {
      type: "text",
      nullable: false,
    },
    DaysFromPlant: {
      type: Number,
      nullable: false,
    },
  }
});