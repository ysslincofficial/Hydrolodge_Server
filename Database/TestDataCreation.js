const AppDataSource = require("./DatabaseCreation");

async function seedDatabase() {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const userRepo = AppDataSource.getRepository("UserAccount");
    const unitRepo = AppDataSource.getRepository("Unit");
    const plantTypeRepo = AppDataSource.getRepository("PlantType");
    const unitPlantRepo = AppDataSource.getRepository("UnitPlant");
    const growthStageRepo = AppDataSource.getRepository("GrowthStage");
    const userAccountLogRepo = AppDataSource.getRepository("UserAccountLog");
    const errorLogRepo = AppDataSource.getRepository("ErrorLog");

    await AppDataSource.query(`PRAGMA foreign_keys = ON`);

    // Clear child tables first
    await unitPlantRepo.clear();
    await unitRepo.clear();
    await growthStageRepo.clear();
    await plantTypeRepo.clear();
    await userRepo.clear();
    await userAccountLogRepo.clear();
    await errorLogRepo.clear();

    // Reset SQLite autoincrement counters
    await AppDataSource.query(`
      DELETE FROM sqlite_sequence
      WHERE name IN (
        'UnitPlants',
        'Units',
        'GrowthStages',
        'PlantTypes',
        'UserAccounts',
        'UserAccountLogs',
        'ErrorLogs'
      )
    `);

    // -------------------------
    // Growth Stages
    // -------------------------
    const seedStage = await growthStageRepo.save({
      stageName: "Seed",
      stageDescription: "The seed has been planted but has not yet germinated.",
      DaysFromPlant: 0,
    });

    const germinationStage = await growthStageRepo.save({
      stageName: "Germination",
      stageDescription:
        "The plant has begun sprouting and forming its first root and shoot structures.",
      DaysFromPlant: 3,
    });

    const seedlingStage = await growthStageRepo.save({
      stageName: "Seedling",
      stageDescription:
        "The young plant has emerged and is beginning early leaf development.",
      DaysFromPlant: 7,
    });

    const vegetativeStage = await growthStageRepo.save({
      stageName: "Vegetative",
      stageDescription:
        "The plant is focused on growing leaves, stems, and overall structure.",
      DaysFromPlant: 21,
    });

    const floweringStage = await growthStageRepo.save({
      stageName: "Flowering",
      stageDescription:
        "The plant has matured and is producing flowers or fruiting structures.",
      DaysFromPlant: 45,
    });

    // -------------------------
    // Plant Types
    // -------------------------
    const basilType = await plantTypeRepo.save({
      plantName: "Basil",
      growthStage: "Seedling",
      plantDescription: "A fragrant herb commonly used in cooking.",
      plantEducationalInfo:
        "Basil grows best in warm conditions with plenty of light.",
      creationDate: new Date(),
    });

    const lettuceType = await plantTypeRepo.save({
      plantName: "Lettuce",
      growthStage: "Vegetative",
      plantDescription: "A leafy green vegetable often used in salads.",
      plantEducationalInfo:
        "Lettuce prefers cooler temperatures and consistent moisture.",
      creationDate: new Date(),
    });

    const tomatoType = await plantTypeRepo.save({
      plantName: "Tomato",
      growthStage: "Flowering",
      plantDescription:
        "A fruiting plant commonly grown in gardens and hydroponic systems.",
      plantEducationalInfo:
        "Tomatoes need strong light and benefit from support as they grow.",
      creationDate: new Date(),
    });

    // -------------------------
    // Users
    // -------------------------
    const user1 = await userRepo.save({
      firstName: "Alice",
      lastName: "Johnson",
      emailAddress: "alice.johnson@example.com",
      accountPassword: "Password123!",
      creationDate: new Date(),
      lastUpdatedDate: new Date(),
    });

    const user2 = await userRepo.save({
      firstName: "Bob",
      lastName: "Smith",
      emailAddress: "bob.smith@example.com",
      accountPassword: "Password123!",
      creationDate: new Date(),
      lastUpdatedDate: new Date(),
    });

    // -------------------------
    // Units
    // Note: use userAccount relation, not userAccountID
    // -------------------------
    const user1Unit1 = await unitRepo.save({
      unitName: "Alice Kitchen Unit",
      userAccount: user1,
      creationDate: new Date(),
    });

    const user1Unit2 = await unitRepo.save({
      unitName: "Alice Office Unit",
      userAccount: user1,
      creationDate: new Date(),
    });

    const user2Unit1 = await unitRepo.save({
      unitName: "Bob Living Room Unit",
      userAccount: user2,
      creationDate: new Date(),
    });

    const user2Unit2 = await unitRepo.save({
      unitName: "Bob Basement Unit",
      userAccount: user2,
      creationDate: new Date(),
    });

    // -------------------------
    // Unit Plants
    // Note: growthStageID is a plain numeric column in your current schema
    // -------------------------
    await unitPlantRepo.save([
      {
        plantName: "Genovese Basil",
        creationDate: new Date(),
        growthStageID: seedlingStage.growthStageID,
        unitId: user1Unit1,
        plantType: basilType,
      },
      {
        plantName: "Romaine Lettuce",
        creationDate: new Date(),
        growthStageID: vegetativeStage.growthStageID,
        unitId: user1Unit1,
        plantType: lettuceType,
      },
      {
        plantName: "Cherry Tomato",
        creationDate: new Date(),
        growthStageID: floweringStage.growthStageID,
        unitId: user1Unit2,
        plantType: tomatoType,
      },
      {
        plantName: "Sweet Basil",
        creationDate: new Date(),
        growthStageID: germinationStage.growthStageID,
        unitId: user1Unit2,
        plantType: basilType,
      },
      {
        plantName: "Iceberg Lettuce",
        creationDate: new Date(),
        growthStageID: seedStage.growthStageID,
        unitId: user2Unit1,
        plantType: lettuceType,
      },
      {
        plantName: "Beefsteak Tomato",
        creationDate: new Date(),
        growthStageID: vegetativeStage.growthStageID,
        unitId: user2Unit1,
        plantType: tomatoType,
      },
      {
        plantName: "Thai Basil",
        creationDate: new Date(),
        growthStageID: seedlingStage.growthStageID,
        unitId: user2Unit2,
        plantType: basilType,
      },
      {
        plantName: "Butterhead Lettuce",
        creationDate: new Date(),
        growthStageID: germinationStage.growthStageID,
        unitId: user2Unit2,
        plantType: lettuceType,
      },
    ]);

    console.log("Database seeded successfully.");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

module.exports = { seedDatabase };