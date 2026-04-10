---- all auto-incremented values start at 1000 so that
---- manually inserted data (admin account, test data, etc.)
---- can have numbers less than 1000 for easier identification

-- SET IDENTITY_INSERT UserAccounts ON/OFF;
-- needs to be used for those manually entered entries

CREATE TABLE UserAccounts (
    UserAccountID INT NOT NULL IDENTITY(1000,1) PRIMARY KEY,
    FirstName VARCHAR(255) NOT NULL,
    LastName VARCHAR(255) NOT NULL,
    EmailAddress VARCHAR(255) NOT NULL UNIQUE,
    AccountPassword VARCHAR(255) NOT NULL,
    CreationDate DATETIME NOT NULL,
    LastUpdatedDate DATETIME NOT NULL
);
GO

CREATE TABLE GrowthStages (
    GrowthStageID INT NOT NULL IDENTITY(1000,1) PRIMARY KEY,
    StageName VARCHAR(255) NOT NULL,
    StageDescription VARCHAR(MAX) NOT NULL,
    DaysFromPlant INT NOT NULL
);
GO

CREATE TABLE Units (
    UnitID INT NOT NULL IDENTITY(1000,1) PRIMARY KEY,
    UnitName VARCHAR(255) NOT NULL,
    CreationDate DATETIME NOT NULL,
    UserAccountID INT NOT NULL
        FOREIGN KEY REFERENCES UserAccounts(UserAccountID)
);
GO

CREATE TABLE PlantTypes (
    PlantTypeID INT NOT NULL IDENTITY(1000,1) PRIMARY KEY,
    PlantName VARCHAR(255) NOT NULL,
    CreationDate DATETIME NOT NULL,
    PlantDescription VARCHAR(MAX) NULL,
    PlantEducationalInfo VARCHAR(MAX) NULL
);
GO

CREATE TABLE UserAccountLogs (
    EntryID INT NOT NULL IDENTITY(1,1) PRIMARY KEY,
    DataValue VARCHAR(MAX) NULL,
    PreviousValue NVARCHAR(MAX) NULL,
    UpdatedValue NVARCHAR(MAX) NULL,
    CreationDate DATETIME NOT NULL,
    UserAccountID INT NOT NULL
        FOREIGN KEY REFERENCES UserAccounts(UserAccountID),

    CONSTRAINT CK_UserAccountLogs_PreviousValue_IsJson
        CHECK (PreviousValue IS NULL OR ISJSON(PreviousValue) = 1),

    CONSTRAINT CK_UserAccountLogs_UpdatedValue_IsJson
        CHECK (UpdatedValue IS NULL OR ISJSON(UpdatedValue) = 1),

    CONSTRAINT CK_UserAccountLogs_AtLeastOneValue
        CHECK (PreviousValue IS NOT NULL OR UpdatedValue IS NOT NULL)
);
GO

CREATE TABLE ErrorLogs (
    ErrorLogID INT NOT NULL IDENTITY(1,1) PRIMARY KEY,
    UserAccountID INT NULL FOREIGN KEY REFERENCES UserAccounts(UserAccountID),
    TimeOfError DATETIME NOT NULL,
    ErrorCode INT NOT NULL,
    ErrorDescription VARCHAR(255) NOT NULL,
    ErrorRoute VARCHAR(255) NOT NULL
);
GO

CREATE TABLE UnitPlants (
    PlantID INT NOT NULL IDENTITY(1000,1) PRIMARY KEY,
    PlantName VARCHAR(255) NOT NULL,
    CreationDate DATETIME NOT NULL,
    UnitID INT NOT NULL
        FOREIGN KEY REFERENCES Units(UnitID),
	GrowthStageID INT NOT NULL 
		  FOREIGN KEY REFERENCES GrowthStages(GrowthStageID),
    PlantTypeID INT NOT NULL
        FOREIGN KEY REFERENCES PlantTypes(PlantTypeID)
);
GO