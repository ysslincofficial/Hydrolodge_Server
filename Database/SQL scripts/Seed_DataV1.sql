-- ==========================================
-- Seed data for UserAccounts, Units, PlantType, and UnitPlants
-- ==========================================

-- Optional: clear existing data in dependency order
-- Uncomment if needed
/*
DELETE FROM UnitPlants;
DELETE FROM ErrorLogs;
DELETE FROM UserAccountLogs;
DELETE FROM Units;
DELETE FROM PlantType;
DELETE FROM UserAccounts;
GO
*/

-- ==========================================
-- Insert 2 UserAccounts
-- ==========================================
INSERT INTO UserAccounts (
    FirstName,
    LastName,
    EmailAddress,
    AccountPassword,
    CreationDate,
    LastUpdatedDate
)
VALUES
(
    'Alice',
    'Thompson',
    'alice.thompson@example.com',
    'Password123!',
    GETDATE(),
    GETDATE()
),
(
    'Brian',
    'Carter',
    'brian.carter@example.com',
    'Password456!',
    GETDATE(),
    GETDATE()
);
GO

-- ==========================================
-- Insert minimal PlantType rows
-- Required because UnitPlants.PlantTypeID is NOT NULL
-- ==========================================
INSERT INTO PlantType (
    PlantName,
    CreationDate,
    GrowthStage,
    PlantDescription,
    PlantEducationalInfo
)
VALUES
(
    'Tomato',
    GETDATE(),
    '{"stage":"Seedling"}',
    'Tomato plant type',
    'Warm-season crop'
),
(
    'Basil',
    GETDATE(),
    '{"stage":"Vegetative"}',
    'Basil plant type',
    'Herb commonly grown indoors'
),
(
    'Pepper',
    GETDATE(),
    '{"stage":"Seedling"}',
    'Pepper plant type',
    'Needs good sunlight'
),
(
    'Lettuce',
    GETDATE(),
    '{"stage":"Mature"}',
    'Lettuce plant type',
    'Cool-season leafy vegetable'
);
GO

-- ==========================================
-- Insert Units
-- Account 1 gets 1 unit
-- Account 2 gets 3 units
-- ==========================================

DECLARE @User1ID INT, @User2ID INT;

SELECT @User1ID = UserAccountID
FROM UserAccounts
WHERE EmailAddress = 'alice.thompson@example.com';

SELECT @User2ID = UserAccountID
FROM UserAccounts
WHERE EmailAddress = 'brian.carter@example.com';

INSERT INTO Units (
    UnitName,
    CreationDate,
    UserAccountID
)
VALUES
('Alice Unit 1', GETDATE(), @User1ID),
('Brian Unit 1', GETDATE(), @User2ID),
('Brian Unit 2', GETDATE(), @User2ID),
('Brian Unit 3', GETDATE(), @User2ID);
GO

-- ==========================================
-- Insert 4 plants for Account 1
-- ==========================================

DECLARE @AliceUnit1ID INT;
DECLARE @TomatoTypeID INT, @BasilTypeID INT, @PepperTypeID INT, @LettuceTypeID INT;

SELECT @AliceUnit1ID = UnitID
FROM Units
WHERE UnitName = 'Alice Unit 1';

SELECT @TomatoTypeID = PlantTypeID FROM PlantType WHERE PlantName = 'Tomato';
SELECT @BasilTypeID = PlantTypeID FROM PlantType WHERE PlantName = 'Basil';
SELECT @PepperTypeID = PlantTypeID FROM PlantType WHERE PlantName = 'Pepper';
SELECT @LettuceTypeID = PlantTypeID FROM PlantType WHERE PlantName = 'Lettuce';

INSERT INTO UnitPlants (
    PlantName,
    CreationDate,
    UnitID,
    PlantTypeID
)
VALUES
('Alice Tomato Plant', GETDATE(), @AliceUnit1ID, @TomatoTypeID),
('Alice Basil Plant', GETDATE(), @AliceUnit1ID, @BasilTypeID),
('Alice Pepper Plant', GETDATE(), @AliceUnit1ID, @PepperTypeID),
('Alice Lettuce Plant', GETDATE(), @AliceUnit1ID, @LettuceTypeID);
GO

-- ==========================================
-- Insert 4 plants for Account 2
-- Spread across 3 units
-- ==========================================

DECLARE @BrianUnit1ID INT, @BrianUnit2ID INT, @BrianUnit3ID INT;

SELECT @BrianUnit1ID = UnitID
FROM Units
WHERE UnitName = 'Brian Unit 1';

SELECT @BrianUnit2ID = UnitID
FROM Units
WHERE UnitName = 'Brian Unit 2';

SELECT @BrianUnit3ID = UnitID
FROM Units
WHERE UnitName = 'Brian Unit 3';

INSERT INTO UnitPlants (
    PlantName,
    CreationDate,
    UnitID,
    PlantTypeID
)
VALUES
('Brian Tomato Plant', GETDATE(), @BrianUnit1ID, @TomatoTypeID),
('Brian Basil Plant', GETDATE(), @BrianUnit2ID, @BasilTypeID),
('Brian Pepper Plant', GETDATE(), @BrianUnit3ID, @PepperTypeID),
('Brian Lettuce Plant', GETDATE(), @BrianUnit1ID, @LettuceTypeID);
GO