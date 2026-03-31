require("reflect-metadata");
const express = require("express");
const http = require("http");
const readline = require("readline");

const AppDataSource = require("./Database/DatabaseCreation");
const GenerateTestData = require("./Database/TestDataCreation");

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


function askToSeedDatabase() {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    rl.question(
      "Do you want to initialize/reset and seed the database? (y/yes to confirm, N to skip): ",
      (answer) => {
        rl.close();

        const normalized = answer.trim().toLowerCase();
        resolve(normalized === "y" || normalized === "yes");
      }
    );
  });
}



async function startServer() {
  try {
    await AppDataSource.initialize();
    console.log("SQLite database initialized.");

    const shouldSeed = await askToSeedDatabase();

    if (shouldSeed) {
      console.log("Seeding database...");
      await GenerateTestData.seedDatabase();
      console.log("Database seeded.");
    } else {
      console.log("Skipping database seed.");
    }

    const server = http.createServer(app);

    server.listen(port, hostname, () => {
      console.log(`Server running at http://${hostname}:${port}/`);
      console.log(`Node version: ${process.version}`);
    });

  } catch (error) {
    console.error("Error during initialization:", error);
  }
}

startServer();