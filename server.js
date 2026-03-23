require("reflect-metadata");
const express = require("express");
const http = require("http");

const AppDataSource = require("./Database/DatabaseCreation");
const UserAccountController = require("./Controllers/UserAccountController");
const UnitController = require("./Controllers/UnitController");
const UnitPlantController = require("./Controllers/UnitPlantController");
const PlantTypeController = require("./Controllers/PlantTypeController");

const app = express();
const hostname = "localhost";
const port = 3000;

app.use(express.json());

app.use(UserAccountController);
app.use(UnitController);
app.use(UnitPlantController);
app.use(PlantTypeController);


app.get("/", (req, res) => {
  res.send("HydroLodge server is running");
});

app.get("/Testng", (req, res) => {
  res.send("Testing call, remove at a later date");
});

AppDataSource.initialize()
  .then(() => {
    console.log("SQLite database initialized.");

    const server = http.createServer(app);

    server.listen(port, hostname, () => {
      console.log(`Server running at http://${hostname}:${port}/`);
      console.log(`Node version: ${process.version}`);
    });
  })
  .catch((error) => {
    console.error("Error during database initialization:", error);
  });