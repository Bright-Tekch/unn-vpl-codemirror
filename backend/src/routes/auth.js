import express from "express";
import dbPromise from "../config/db.js";

const router = express.Router();

// LOGIN ROUTE
router.post("/login", async (req, res) => {
  const { matric_no, password } = req.body;

  if (!matric_no || !password) {
    return res
      .status(400)
      .json({ error: "Matriculation number and password are required." });
  }

  try {
    // Wait for the database connection
    const db = await dbPromise;

    // Query SQLite for the student
    const user = await db.get("SELECT * FROM users WHERE matric_no = ?", [
      matric_no,
    ]);

    if (!user) {
      return res.status(401).json({ error: "Invalid matriculation number." });
    }

    // Using plain text password comparison for the prototype
    if (password !== user.password) {
      return res.status(401).json({ error: "Incorrect password." });
    }

    // Success! Send the user data back
    return res.json({
      message: "Login successful",
      user: {
        id: user.id,
        matric_no: user.matric_no,
        name: user.name,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({ error: "Internal server error." });
  }
});

// TEMPORARY REGISTER ROUTE (To easily create test students)
router.post("/register", async (req, res) => {
  const { matric_no, name, password } = req.body;

  if (!matric_no || !name || !password) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const db = await dbPromise;
    await db.run(
      "INSERT INTO users (matric_no, name, password) VALUES (?, ?, ?)",
      [matric_no, name, password],
    );
    res.json({ message: "Test student created successfully!" });
  } catch (error) {
    console.error("Register Error:", error);
    res
      .status(400)
      .json({
        error: "Could not create user. Matric number might already exist.",
      });
  }
});

export default router;
