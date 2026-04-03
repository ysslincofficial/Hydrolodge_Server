PRAGMA foreign_keys = ON;

BEGIN TRANSACTION;

-- Clear child tables first, then parent tables
DELETE FROM UnitPlants;
DELETE FROM Units;
DELETE FROM GrowthStages;
DELETE FROM PlantTypes;
DELETE FROM UserAccounts;
DELETE FROM UserAccountLogs;
DELETE FROM ErrorLogs;

-- Reset autoincrement counters
DELETE FROM sqlite_sequence
WHERE name IN (
    'UnitPlants',
    'Units',
    'GrowthStages',
    'PlantTypes',
    'UserAccounts',
    'UserAccountLogs',
    'ErrorLogs'
);

-- ------------------------------------
-- Insert GrowthStages
-- ------------------------------------
INSERT INTO GrowthStages (
    stageName,
    stageDescription,
    DaysFromPlant
) VALUES
(
    'Seed',
    'The seed has been planted but has not yet germinated.',
    0
),
(
    'Germination',
    'The plant has begun sprouting and forming its first root and shoot structures.',
    3
),
(
    'Seedling',
    'The young plant has emerged and is beginning early leaf development.',
    7
),
(
    'Vegetative',
    'The plant is focused on growing leaves, stems, and overall structure.',
    21
),
(
    'Flowering',
    'The plant has matured and is producing flowers or fruiting structures.',
    45
);

-- ------------------------------------
-- Insert PlantTypes
-- ------------------------------------
INSERT INTO PlantTypes (
    plantName,
    creationDate,
    growthStage,
    plantDescription,
    plantEducationalInfo
) VALUES
(
    'Basil',
    CURRENT_TIMESTAMP,
    'Seedling',
    'A fragrant herb commonly used in cooking.',
    'Basil grows best in warm conditions with plenty of light.'
),
(
    'Lettuce',
    CURRENT_TIMESTAMP,
    'Vegetative',
    'A leafy green vegetable often used in salads.',
    'Lettuce prefers cooler temperatures and consistent moisture.'
),
(
    'Tomato',
    CURRENT_TIMESTAMP,
    'Flowering',
    'A fruiting plant commonly grown in gardens and hydroponic systems.',
    'Tomatoes need strong light and benefit from support as they grow.'
);

-- ------------------------------------
-- Insert UserAccounts
-- ------------------------------------
INSERT INTO UserAccounts (
    firstName,
    lastName,
    emailAddress,
    accountPassword,
    creationDate,
    lastUpdatedDate
) VALUES
(
    'Alice',
    'Johnson',
    'alice.johnson@example.com',
    'Password123!',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
),
(
    'Bob',
    'Smith',
    'bob.smith@example.com',
    'Password123!',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
);

-- ------------------------------------
-- Insert Units
-- Assumes:
-- UserAccountID 1 = Alice
-- UserAccountID 2 = Bob
-- ------------------------------------
INSERT INTO Units (
    unitName,
    creationDate,
    UserAccountID
) VALUES
(
    'Alice Kitchen Unit',
    CURRENT_TIMESTAMP,
    1
),
(
    'Alice Office Unit',
    CURRENT_TIMESTAMP,
    1
),
(
    'Bob Living Room Unit',
    CURRENT_TIMESTAMP,
    2
),
(
    'Bob Basement Unit',
    CURRENT_TIMESTAMP,
    2
);

-- ------------------------------------
-- Insert UnitPlants
-- Assumes:
-- UnitID: 1=Alice Kitchen, 2=Alice Office, 3=Bob Living Room, 4=Bob Basement
-- PlantTypeID: 1=Basil, 2=Lettuce, 3=Tomato
-- GrowthStageID:
--   1=Seed
--   2=Germination
--   3=Seedling
--   4=Vegetative
--   5=Flowering
-- ------------------------------------
INSERT INTO UnitPlants (
    plantName,
    creationDate,
    growthStageID,
    UnitID,
    PlantTypeID
) VALUES
(
    'Genovese Basil',
    CURRENT_TIMESTAMP,
    3,
    1,
    1
),
(
    'Romaine Lettuce',
    CURRENT_TIMESTAMP,
    4,
    1,
    2
),
(
    'Cherry Tomato',
    CURRENT_TIMESTAMP,
    5,
    2,
    3
),
(
    'Sweet Basil',
    CURRENT_TIMESTAMP,
    2,
    2,
    1
),
(
    'Iceberg Lettuce',
    CURRENT_TIMESTAMP,
    1,
    3,
    2
),
(
    'Beefsteak Tomato',
    CURRENT_TIMESTAMP,
    4,
    3,
    3
),
(
    'Thai Basil',
    CURRENT_TIMESTAMP,
    3,
    4,
    1
),
(
    'Butterhead Lettuce',
    CURRENT_TIMESTAMP,
    2,
    4,
    2
);

COMMIT;