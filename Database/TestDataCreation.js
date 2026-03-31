const AppDataSource = require("./DatabaseCreation");

async function seedDatabase() {
  try {
    const userRepo = AppDataSource.getRepository("UserAccount");
    const unitRepo = AppDataSource.getRepository("Unit");
    const plantTypeRepo = AppDataSource.getRepository("PlantType");
    const unitPlantRepo = AppDataSource.getRepository("UnitPlant");

    await unitPlantRepo.clear();
    await unitRepo.clear();
    await plantTypeRepo.clear();
    await userRepo.clear();

    const basilType = await plantTypeRepo.save({
      plantName: "Basil",
      growthStage: "Seedling",
      plantDescription: "A fragrant herb commonly used in cooking.",
      plantEducationalInfo: "Basil grows best in warm conditions with plenty of light.",
      creationDate: new Date(),
    });

    const lettuceType = await plantTypeRepo.save({
      plantName: "Lettuce",
      growthStage: "Vegetative",
      plantDescription: "A leafy green vegetable often used in salads.",
      plantEducationalInfo: "Lettuce prefers cooler temperatures and consistent moisture.",
      creationDate: new Date(),
    });

    const tomatoType = await plantTypeRepo.save({
      plantName: "Tomato",
      growthStage: "Flowering",
      plantDescription: "A fruiting plant commonly grown in gardens and hydroponic systems.",
      plantEducationalInfo: "Tomatoes need strong light and benefit from support as they grow.",
      creationDate: new Date(),
    });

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

    const user1Unit1 = await unitRepo.save({
      unitName: "Alice Kitchen Unit",
      userAccountID: user1.userAccountID,
      creationDate: new Date(),
    });

    const user1Unit2 = await unitRepo.save({
      unitName: "Alice Office Unit",
      userAccountID: user1.userAccountID,
      creationDate: new Date(),
    });

    const user2Unit1 = await unitRepo.save({
      unitName: "Bob Living Room Unit",
      userAccountID: user2.userAccountID,
      creationDate: new Date(),
    });

    const user2Unit2 = await unitRepo.save({
      unitName: "Bob Basement Unit",
      userAccountID: user2.userAccountID,
      creationDate: new Date(),
    });

    await unitPlantRepo.save([
  {
    plantName: "Genovese Basil",
    creationDate: new Date(),
    unitId: user1Unit1,
    plantType: basilType,
  },
  {
    plantName: "Romaine Lettuce",
    creationDate: new Date(),
    unitId: user1Unit1,
    plantType: lettuceType,
  },
  {
    plantName: "Cherry Tomato",
    creationDate: new Date(),
    unitId: user1Unit2,
    plantType: tomatoType,
  },
  {
    plantName: "Sweet Basil",
    creationDate: new Date(),
    unitId: user1Unit2,
    plantType: basilType,
  },
  {
    plantName: "Iceberg Lettuce",
    creationDate: new Date(),
    unitId: user2Unit1,
    plantType: lettuceType,
  },
  {
    plantName: "Beefsteak Tomato",
    creationDate: new Date(),
    unitId: user2Unit1,
    plantType: tomatoType,
  },
  {
    plantName: "Thai Basil",
    creationDate: new Date(),
    unitId: user2Unit2,
    plantType: basilType,
  },
  {
    plantName: "Butterhead Lettuce",
    creationDate: new Date(),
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