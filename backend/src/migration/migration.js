// Fix for migration.js
const mysql = require("mysql2");
const koneksi = mysql.createConnection({
  host: "localhost",
  user: "IceCreamPink",
  password: "admin123",
});

const createTasksTable = (connection) => {
  const q = `CREATE TABLE IF NOT EXISTS tasks(
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
    due_date DATE,
    is_completed BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`;

  connection.query(q, (err, result) => {
    if (err) {
      console.error("Failed to create tasks table:", err.stack);
      return;
    }
    console.log("Tasks table created or already exists");
  });
};

const migration = () => {
  koneksi.connect((err) => {
    if (err) {
      console.error("Failed to connect:", err.stack);
      return;
    }

    console.log("Connected to MySQL server");

    koneksi.query("CREATE DATABASE IF NOT EXISTS toDoList", (err, result) => {
      if (err) {
        console.error("Failed to create database:", err.stack);
        return;
      }

      console.log("Database created or already exists");

      // Connect to the todoList database
      const db = require("../model/db");
      createTasksTable(db);

      koneksi.end();
    });
  });
};

module.exports = migration;
