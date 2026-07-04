import express from "express";
import fs from "fs";
import path from "path";
import { exec } from "child_process";
import { fileURLToPath } from "url";
import dbPromise from "../config/db.js"; // <-- Database imported here

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tempDir = path.join(__dirname, "../../temp");
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

router.post("/execute", (req, res) => {
  const { language, code, matric_no } = req.body;

  if (!code) {
    return res.status(400).json({ error: "No code provided." });
  }

  if (language !== "python") {
    return res
      .status(400)
      .json({ error: "Only Python is supported in this phase." });
  }

  const safeMatricNo = matric_no ? matric_no.replace(/\//g, "_") : "guest";
  const filename = `script_${safeMatricNo}_${Date.now()}.py`;
  const filePath = path.join(tempDir, filename);

  fs.writeFileSync(filePath, code);

  const executeCmd = `python ${filePath}`;
  
  console.log(`Executing ${filename} for student ${safeMatricNo}...`);

  // THIS IS WHERE YOUR NEW BLOCK GOES:
  exec(executeCmd, { timeout: 5000 }, async (error, stdout, stderr) => {
    // Clean up: Delete the temporary file
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Determine the final status and output for the database
    let status = "success";
    let finalOutput = stdout;

    if (error) {
      status = "error";
      finalOutput = error.killed
        ? "Execution Timed Out: Code ran for more than 5 seconds."
        : stderr || error.message;
    } else if (stderr) {
      status = "error";
      finalOutput = stderr;
    }

    // Save everything permanently to the SQLite database
    try {
      const db = await dbPromise;
      await db.run(
        "INSERT INTO submissions (matric_no, code, output, status) VALUES (?, ?, ?, ?)",
        [safeMatricNo, code, finalOutput, status],
      );
      console.log(`Submission saved for ${safeMatricNo}`);
    } catch (dbErr) {
      console.error("Failed to save submission to database:", dbErr);
    }

    // Finally, send the response back to the React frontend
    if (status === "error") {
      return res.json({ error: finalOutput });
    }

    return res.json({ output: finalOutput });
  });
});

export default router;
