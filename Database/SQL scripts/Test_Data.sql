
BEGIN TRANSACTION;
-- =========================
-- GrowthStages
-- =========================
INSERT INTO GrowthStages ( StageName, StageDescription, DaysFromPlant)
VALUES
    ( 'Seed', 'The seed has been planted but has not yet germinated.', 0),
    ( 'Germination', 'The plant has begun sprouting and forming its first root and shoot structures.', 3),
    ( 'Seedling', 'The young plant has emerged and is beginning early leaf development.', 7),
    ( 'Vegetative', 'The plant is focused on growing leaves, stems, and overall structure.', 21),
    ( 'Flowering', 'The plant has matured and is producing flowers or fruiting structures.', 45);

-- =========================
-- PlantTypes
-- =========================
INSERT INTO PlantTypes (
    PlantName,
    PlantDescription,
    PlantEducationalInfo,
    CreationDate
)
VALUES
    (
        'Basil',
        'A fragrant herb commonly used in cooking.',
        'Basil grows best in warm conditions with plenty of light.',
        CURRENT_TIMESTAMP
    ),
    (
        'Lettuce',
        'A leafy green vegetable often used in salads.',
        'Lettuce prefers cooler temperatures and consistent moisture.',
        CURRENT_TIMESTAMP
    ),
    (
        'Tomato',
        'A fruiting plant commonly grown in gardens and hydroponic systems.',
        'Tomatoes need strong light and benefit from support as they grow.',
        CURRENT_TIMESTAMP
    );

-- =========================
-- UserAccounts
-- Replace password hashes with real hashed values if required
-- =========================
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
        'Johnson',
        'alice.johnson@example.com',
        'REPLACE_WITH_HASH_OF_Password123!',
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    ),
    (
        'Bob',
        'Smith',
        'bob.smith@example.com',
        'REPLACE_WITH_HASH_OF_Password',
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    );

-- =========================
-- Units
-- =========================
INSERT INTO Units (
    UnitName,
    CreationDate,
    UserAccountID
)
VALUES
    ('Alice Kitchen Unit', CURRENT_TIMESTAMP, 1000),
    ('Alice Office Unit', CURRENT_TIMESTAMP, 1000),
    ('Bob Living Room Unit', CURRENT_TIMESTAMP, 1001),
    ('Bob Basement Unit', CURRENT_TIMESTAMP, 1001);

-- =========================
-- UnitPlants
-- =========================
INSERT INTO UnitPlants (
    PlantName,
    CreationDate,
    GrowthStageID,
    PlantTypeID,
    UnitID
)
VALUES
    ('Genovese Basil', CURRENT_TIMESTAMP, 1002, 1000, 1000),
    ('Romaine Lettuce', CURRENT_TIMESTAMP, 1003, 1001, 1000),
    ('Cherry Tomato', CURRENT_TIMESTAMP, 1004, 1002, 1001),
    ('Sweet Basil', CURRENT_TIMESTAMP, 1001, 1000, 1001),
    ('Iceberg Lettuce', CURRENT_TIMESTAMP, 1000, 1001, 1002),
    ('Beefsteak Tomato', CURRENT_TIMESTAMP, 1003, 1002, 1002),
    ('Thai Basil', CURRENT_TIMESTAMP, 1002, 1000, 1003),
    ('Butterhead Lettuce', CURRENT_TIMESTAMP, 1001, 1001, 1003);

-- =========================
-- UserAccountLogs
-- =========================
INSERT INTO UserAccountLogs (
    DataValue,
    PreviousValue,
    UpdatedValue,
    CreationDate,
    UserAccountID
)
VALUES
    (
        'EmailAddress',
        NULL,
        '{"FirstName":"Alice","LastName":"Johnson","EmailAddress":"alice.johnson@example.com","AccountPassword":"password1"}',
        CURRENT_TIMESTAMP,
        1000
    ),
    (
        'EmailAddress',
        NULL,
        '{"FirstName":"Bob","LastName":"Smith","EmailAddress":"bob.smith@example.com","AccountPassword":"password2"}',
        CURRENT_TIMESTAMP,
        1001
    );

-- =========================
-- ErrorLogs
-- =========================
INSERT INTO ErrorLogs (
    TimeOfError,
    ErrorCode,
    ErrorDescription,
    UserAccountID,
    ErrorRoute
)
VALUES
    (
        CURRENT_TIMESTAMP,
        1001,
        'Sample seeded error log entry.',
        1000,
        '/HydroLodge/SampleRoute'
    );

COMMIT;