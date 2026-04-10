const AppDataSource = require("./DatabaseCreation");
const HashingLogic = require("../Logic/PasswordHashing");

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

    await unitPlantRepo.clear();
    await unitRepo.clear();
    await growthStageRepo.clear();
    await plantTypeRepo.clear();
    await userRepo.clear();
    await userAccountLogRepo.clear();
    await errorLogRepo.clear();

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

    const seedStage = await growthStageRepo.save({
      StageName: "Seed",
      StageDescription: "The seed has been planted but has not yet germinated.",
      DaysFromPlant: 0,
    });

    const germinationStage = await growthStageRepo.save({
      StageName: "Germination",
      StageDescription:
        "The plant has begun sprouting and forming its first root and shoot structures.",
      DaysFromPlant: 3,
    });

    const seedlingStage = await growthStageRepo.save({
      StageName: "Seedling",
      StageDescription:
        "The young plant has emerged and is beginning early leaf development.",
      DaysFromPlant: 7,
    });

    const vegetativeStage = await growthStageRepo.save({
      StageName: "Vegetative",
      StageDescription:
        "The plant is focused on growing leaves, stems, and overall structure.",
      DaysFromPlant: 21,
    });

    const floweringStage = await growthStageRepo.save({
      StageName: "Flowering",
      StageDescription:
        "The plant has matured and is producing flowers or fruiting structures.",
      DaysFromPlant: 45,
    });

    const basilType = await plantTypeRepo.save({
      PlantName: "Basil",
      GrowthStage: "Seedling",
      PlantDescription: "A fragrant herb commonly used in cooking.",
      PlantEducationalInfo:
        "Basil grows best in warm conditions with plenty of light.",
      CreationDate: new Date(),
    });

    const lettuceType = await plantTypeRepo.save({
      PlantName: "Lettuce",
      GrowthStage: "Vegetative",
      PlantDescription: "A leafy green vegetable often used in salads.",
      PlantEducationalInfo:
        "Lettuce prefers cooler temperatures and consistent moisture.",
      CreationDate: new Date(),
    });

    const tomatoType = await plantTypeRepo.save({
      PlantName: "Tomato",
      GrowthStage: "Flowering",
      PlantDescription:
        "A fruiting plant commonly grown in gardens and hydroponic systems.",
      PlantEducationalInfo:
        "Tomatoes need strong light and benefit from support as they grow.",
      CreationDate: new Date(),
    });

    const user1 = await userRepo.save({
      FirstName: "Alice",
      LastName: "Johnson",
      EmailAddress: "alice.johnson@example.com",
      AccountPassword: await HashingLogic.HashPassword("Password123!"),
      CreationDate: new Date(),
      LastUpdatedDate: new Date(),
    });

    const user2 = await userRepo.save({
      FirstName: "Bob",
      LastName: "Smith",
      EmailAddress: "bob.smith@example.com",
      AccountPassword: await HashingLogic.HashPassword("Password"),
      CreationDate: new Date(),
      LastUpdatedDate: new Date(),
    });

    const user1Unit1 = await unitRepo.save({
      UnitName: "Alice Kitchen Unit",
      CreationDate: new Date(),
      UserAccountID: user1.UserAccountID,
      userAccount: user1,
    });

    const user1Unit2 = await unitRepo.save({
      UnitName: "Alice Office Unit",
      CreationDate: new Date(),
      UserAccountID: user1.UserAccountID,
      userAccount: user1,
    });

    const user2Unit1 = await unitRepo.save({
      UnitName: "Bob Living Room Unit",
      CreationDate: new Date(),
      UserAccountID: user2.UserAccountID,
      userAccount: user2,
    });

    const user2Unit2 = await unitRepo.save({
      UnitName: "Bob Basement Unit",
      CreationDate: new Date(),
      UserAccountID: user2.UserAccountID,
      userAccount: user2,
    });

    await unitPlantRepo.save([
      {
        PlantName: "Genovese Basil",
        CreationDate: new Date(),
        GrowthStageID: seedlingStage.GrowthStageID,
        PlantTypeID: basilType.PlantTypeID,
        unit: user1Unit1,
        plantType: basilType,
      },
      {
        PlantName: "Romaine Lettuce",
        CreationDate: new Date(),
        GrowthStageID: vegetativeStage.GrowthStageID,
        PlantTypeID: lettuceType.PlantTypeID,
        unit: user1Unit1,
        plantType: lettuceType,
      },
      {
        PlantName: "Cherry Tomato",
        CreationDate: new Date(),
        GrowthStageID: floweringStage.GrowthStageID,
        PlantTypeID: tomatoType.PlantTypeID,
        unit: user1Unit2,
        plantType: tomatoType,
      },
      {
        PlantName: "Sweet Basil",
        CreationDate: new Date(),
        GrowthStageID: germinationStage.GrowthStageID,
        PlantTypeID: basilType.PlantTypeID,
        unit: user1Unit2,
        plantType: basilType,
      },
      {
        PlantName: "Iceberg Lettuce",
        CreationDate: new Date(),
        GrowthStageID: seedStage.GrowthStageID,
        PlantTypeID: lettuceType.PlantTypeID,
        unit: user2Unit1,
        plantType: lettuceType,
      },
      {
        PlantName: "Beefsteak Tomato",
        CreationDate: new Date(),
        GrowthStageID: vegetativeStage.GrowthStageID,
        PlantTypeID: tomatoType.PlantTypeID,
        unit: user2Unit1,
        plantType: tomatoType,
      },
      {
        PlantName: "Thai Basil",
        CreationDate: new Date(),
        GrowthStageID: seedlingStage.GrowthStageID,
        PlantTypeID: basilType.PlantTypeID,
        unit: user2Unit2,
        plantType: basilType,
      },
      {
        PlantName: "Butterhead Lettuce",
        CreationDate: new Date(),
        GrowthStageID: germinationStage.GrowthStageID,
        PlantTypeID: lettuceType.PlantTypeID,
        unit: user2Unit2,
        plantType: lettuceType,
      },
    ]);

    await userAccountLogRepo.save([
  {
    DataValue: "New UserAccount Creation",
    PreviousValue: null,
    UserAccountID: user1.UserAccountID,
    UpdatedValue: {
      FirstName: "Alice",
      LastName: "Johnson",
      EmailAddress: "alice.johnson@example.com",
      AccountPassword: await HashingLogic.HashPassword("Password123!"),
    },
    CreationDate: new Date(),
  },
  {
    DataValue: "New UserAccount Creation",
    PreviousValue: null,
    UserAccountID: user2.UserAccountID,
    UpdatedValue: {
      FirstName: "Bob",
      LastName: "Smith",
      EmailAddress: "bob.smith@example.com",
      AccountPassword: await HashingLogic.HashPassword("Password"),
    },
    CreationDate: new Date(),
  },
]);

    await errorLogRepo.save([
      {
        TimeOfError: new Date(),
        ErrorCode: 1001,
        ErrorDescription: "Sample seeded error log entry.",
        UserAccountID: user1.UserAccountID,
        Route: "/HydroLodge/SampleRoute",
      },
    ]);

    console.log("Database seeded successfully.");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

module.exports = { seedDatabase };