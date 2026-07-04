import sqlite3 from "sqlite3";
import { open } from "sqlite";
import dotenv from "dotenv";

dotenv.config();

// Create the connection promise
const dbPromise = open({
  filename: "./vpl_database.sqlite",
  driver: sqlite3.Database,
});

// Initialize tables once the connection opens
dbPromise
  .then(async (db) => {
    console.log("SQLite Database Connected & Tables Initialized");

    await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      matric_no TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

    await db.exec(`
    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      matric_no TEXT NOT NULL,
      code TEXT NOT NULL,
      output TEXT,
      status TEXT NOT NULL,
      submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  })
  .catch((err) => {
    console.error("Failed to initialize SQLite database:", err);
  });

// THIS IS THE CRITICAL LINE THAT FIXES THE CRASH:
export default dbPromise;
