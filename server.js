require("reflect-metadata");
const express = require("express");
const cors = require("cors");
const http = require("http");
const readline = require("readline");

const AppDataSource = require("./Database/DatabaseCreation");
const GenerateTestData = require("./Database/TestDataCreation");

const UserAccountController = require("./Controllers/UserAccountController");
const UnitController = require("./Controllers/UnitController");
const UnitPlantController = require("./Controllers/UnitPlantController");
const PlantTypeController = require("./Controllers/PlantTypeController");
const WordpressController = require("./Controllers/External APIs/WordpressController");

const app = express();
const hostname = "0.0.0.0";
const port = 3000;

app.use(express.json());
app.use(cors());

app.use(UserAccountController);
app.use(UnitController);
app.use(UnitPlantController);
app.use(PlantTypeController);
app.use(WordpressController);

app.get("/", (req, res) => {
  res.send("HydroLodge server is running");
});

/**
 * Asks the user if they want to initialize/reset and seed the database
 * @returns {Promise<boolean>} A promise that resolves to true if the user confirms, false otherwise
 */
function askToSeedDatabase() {
  return new Promise((resolve) => {
    // Create a readline interface to handle user input
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    // Prompt the user for confirmation
    rl.question(
      "Do you want to initialize/reset and seed the database? (y/yes to confirm, Enter to skip): ",
      (answer) => {
        // Close the readline interface after getting the answer
        rl.close();

        const normalized = answer.trim().toLowerCase();
        resolve(normalized === "y" || normalized === "yes");
      }
    );
  });
}

/**
 * Function that prompts the user for a WordPress server name and returns it as a Promise
 * @returns {Promise<string>} A promise that resolves to the WordPress server name
 */
function askForWordpress() {
  return new Promise((resolve) => {
    // Create a readline interface to handle user input
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    // Prompt the user for confirmation
    rl.question(
      "enter the name of the wordpress server you want to use (pressing enter will use default value of localhost/wordpress'): ",
      (answer) => {
        // Close the readline interface after getting the answer
        rl.close();

        // Trim whitespace from the user input
        const normalized = answer.trim();
        // Check if the user entered "default" or left it empty
        if (normalized === "default" || normalized === "") {
          // Resolve with default value
          resolve("localhost/wordpress");
        } else {
          // Resolve with the user's input
          resolve(normalized);
        }
        }
    );
  });
}




/**
 * Function to start the server and initialize the database
 * Handles database initialization, optional seeding, and server startup
 */
async function startServer() {
  try {

    const wordpressValue = await askForWordpress();
    app.locals.localhostWordpress = wordpressValue;
    console.log(`Using wordpress server: ${wordpressValue}`);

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