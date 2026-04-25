CREATE DATABASE Activities;
GO

USE Activities;
GO

CREATE TABLE Projects (
  project_id INT IDENTITY(1,1) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description NVARCHAR(MAX),
  start_date DATE,
  finished_date DATE,
  creator_employee_number VARCHAR(20)
);
GO

CREATE TABLE Tasks (
  task_id INT IDENTITY(1,1) PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description NVARCHAR(MAX),
  due_date DATETIME,
  issue_date DATETIME,
  update_date DATETIME,
  closed BIT DEFAULT 0 NOT NULL,
  project_id INT,
  creator_employee_number VARCHAR(20),
  assigned_to_employee_number VARCHAR(20),
  CONSTRAINT FK_Tasks_Projects FOREIGN KEY (project_id) REFERENCES Projects(project_id) ON DELETE CASCADE
);
GO
