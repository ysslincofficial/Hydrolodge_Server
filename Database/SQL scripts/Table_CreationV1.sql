-- all autoIncrimented values start at 100 so that
-- manually inserted data (admin account, test data, etc)
-- can have numbers less that 1000 for easier identification

-- SET IDENTITY_INSERT UserAccounts ON/OFF;
-- needs to be used for those manually entered
-- entries

-- EmailAccount and AccountPassword may need to be
-- altered based on hashing/salting requirements
CREATE TABLE UserAccounts (
	UserAccountID int  Not Null IDENTITY(1000,1) Primary Key,
	FirstName varchar(255) Not Null,
	LastName varchar(255) Not Null,
	EmailAddress varchar(255) Not Null Unique,
	AccountPassword varchar(255) Not Null,
	CreationDate Datetime Not Null,
	LastUpdatedDate Datetime Not Null,
);
Go 

CREATE TABLE Units (
	UnitID int  Not Null IDENTITY(1000,1)  PRIMARY KEY,
	UnitName varchar(255) Not Null,
	CreationDate Datetime Not Null,
	UserAccountID int FOREIGN KEY REFERENCES UserAccounts(UserAccountID)
);
Go 

-- may need to be altered base on finding relating
-- to storing json objects in sql 
CREATE TABLE PlantType (
	PlantTypeID int  Not Null IDENTITY(1000,1)  PRIMARY KEY,
	PlantName varchar(255) Not Null,
	CreationDate Datetime Not Null,
	GrowthStage NVARCHAR(Max) Not Null,
	PlantDescription VARCHAR(Max),
	PlantEducationalInfo VARCHAR(Max),
);
Go 

-- not sure if contraint here to ensure that both 
-- PreviousValue and UpdatedValue cannot be null 
-- for the same entry is should be here or server side
CREATE TABLE UserAccountLogs (
	EntryID int  Not Null IDENTITY(1,1) Primary Key,
	DataValue VARCHAR(Max), -- do not remember what this is for
	PreviousValue VARCHAR(Max),
	UpdatedValue VARCHAR(Max),
	CreationDate Datetime Not Null,
	UserAccountID int Not Null FOREIGN KEY REFERENCES UserAccounts(UserAccountID),
);
Go 

CREATE TABLE ErrorLogs (
	ErrorLogID int  Not Null IDENTITY(1,1) Primary Key,
	TimeOfError Datetime Not Null,
	ErrorCode int Not Null,
	ErrorDescription VARCHAR(Max) Not Null,
	UserAccountID int Not Null FOREIGN KEY REFERENCES UserAccounts(UserAccountID),
);
Go

CREATE TABLE UnitPlants (
	PlantId int Not Null IDENTITY(1000,1) PRIMARY KEY,
	PlantName varchar(255) Not Null,
	CreationDate Datetime Not Null,
	UnitID int  Not Null FOREIGN KEY REFERENCES Units(UnitID),
	PlantTypeID int  Not Null FOREIGN KEY REFERENCES PlantType(PlantTypeID)
);
Go 

