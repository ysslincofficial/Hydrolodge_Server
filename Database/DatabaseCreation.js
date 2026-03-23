const { DataSource } = require("typeorm");

const UserAccount = require("./Entities/UserAccount");
const Unit = require("./Entities/Unit");
const PlantType = require("./Entities/PlantType");
const UserAccountLog = require("./Entities/UserAccountLog");
const ErrorLog = require("./Entities/ErrorLog");
const UnitPlant = require("./Entities/UnitPlant");

const AppDataSource = new DataSource({
  type: "sqlite",
  database: "HydroLodge.db",
  synchronize: true,
  logging: false,
  entities: [
    UserAccount,
    Unit,
    PlantType,
    UserAccountLog,
    ErrorLog,
    UnitPlant,
  ],
});

module.exports = AppDataSource;