CREATE DATABASE Activites;
GO

USE Actividades;
GO

CREATE TABLE Projects (
  ProjectId INT IDENTITY(1,1) PRIMARY KEY,
  Name VARCHAR(100) NOT NULL,
  Description NVARCHAR(MAX),
  StartDate DATE,
  FinishedDate DATE,
  CreatorEmployeeNumber VARCHAR(20)
);
GO

CREATE TABLE Tasks (
  TaskId INT IDENTITY(1,1) PRIMARY KEY,
  Title VARCHAR(150) NOT NULL,
  Description NVARCHAR(MAX),
  DueDate DATETIME,
  IssueDate DATETIME,
  UpdateDate DATETIME,
  Closed BIT DEFAULT 0 NOT NULL,
  ProjectId INT,
  CreatorEmployeeNumber VARCHAR(20),
  AssignedToEmployeeNumber VARCHAR(20),
  CONSTRAINT FK_Tasks_Projects FOREIGN KEY (ProjectId) REFERENCES Projects(ProjectId) ON DELETE CASCADE
);
GO
