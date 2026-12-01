const pool = require("../services/db");

const SQLSTATEMENT = `
DROP TABLE IF EXISTS User;

DROP TABLE IF EXISTS WellnessChallenge;

DROP TABLE IF EXISTS UserCompletion;

DROP TABLE IF EXISTS Pets;

DROP TABLE IF EXISTS PetsOwned;

CREATE TABLE User (
user_id INT AUTO_INCREMENT PRIMARY KEY,
username VARCHAR(255) NOT NULL,
points INT DEFAULT 0,
currency INT DEFAULT 0,
pet_equiped INT DEFAULT 0
);

CREATE TABLE WellnessChallenge (
challenge_id INT AUTO_INCREMENT PRIMARY KEY,
creator_id INT NOT NULL,
description TEXT NOT NULL,
points INT NOT NULL
);

CREATE TABLE UserCompletion (
completion_id INT AUTO_INCREMENT PRIMARY KEY,
challenge_id INT NOT NULL,
user_id INT NOT NULL,
details TEXT
);

CREATE TABLE Pets (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(32),
price INT NOT NULL,
modifier INT NOT NULL
);

CREATE TABLE PetsOwned (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(32),
pet_id INT NOT NULL,
user_id INT NOT NULL,
modifier INT NOT NULL
);

INSERT INTO User (username, points, currency) VALUES
('Ash', 300, 300),
('Misty', 200, 300),
('Brock', 100, 300),
('Gary', 100, 300);

INSERT INTO WellnessChallenge (description, creator_id, points) VALUES
('SAMPLE TEXT', 3, 100),
('LOREM IPSUM', 2, 100),
('SAMPLE TEXT', 1, 10),
('LOREM IPSUM', 1, 50);

INSERT INTO Pets (name, price, modifier) VALUES
('Ant', 0, 1),
('Dog', 100, 3);

INSERT INTO PetsOwned (name, pet_id, user_id, modifier) VALUES
('Ant', 1, 1, 1),
('Ant', 1, 2, 1),
('Ant', 1, 3, 1),
('Ant', 1, 4, 1),
('Dog', 2, 1, 3);
`;

pool.query(SQLSTATEMENT, (error, results, fields) => {
  if (error) {
    console.error("Error creating tables:", error);
  } else {
    console.log("Tables created successfully:", results);
  }
  process.exit();
});