// GrowthStage.js
const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "GrowthStage",
  tableName: "GrowthStages",
  columns: {
    GrowthStageID: {
      name: "GrowthStageID",
      type: Number,
      primary: true,
      generated: "increment",
    },
    StageName: {
      type: "varchar",
      length: 255,
      nullable: false,
    },
    StageDescription: {
      type: "text",
      nullable: false,
    },
    DaysFromPlant: {
      type: Number,
      nullable: false,
    },
  }
});