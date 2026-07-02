import express from "express";
import fs from "fs";
import path from "path";
import { exec } from "child_process";
import { fileURLToPath } from "url";

const router = express.Router();

// ES Module workaround to get the current directory path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create a 'temp' directory in the root of the backend if it doesn't exist
const tempDir = path.join(__dirname, "../../temp");
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

router.post("/execute", (req, res) => {
  const { language, code } = req.body;

  if (!code) {
    return res.status(400).json({ error: "No code provided." });
  }

  if (language !== "python") {
    return res
      .status(400)
      .json({ error: "Only Python is supported in this phase." });
  }

  // 1. Generate a unique filename for this specific execution
  const filename = `script_${Date.now()}.py`;
  const filePath = path.join(tempDir, filename);

  // 2. Write the student's code to the temporary file
  fs.writeFileSync(filePath, code);

  // 3. Prepare the execution command
  // Docker - Secure, isolated sandbox
  // -rm: Automatically destroy the container after it finishes
  // -v: Mount the 'temp' folder from Windows into the Linux container at '/app'
  // -w: Set the working directory inside the container to '/app'
  // python:3.9-slim: A very lightweight version of Python
  // const dockerCmd = `docker run --rm -v "${tempDir}:/app" -w /app python:3.9-slim python ${filename}`;
  // --- DEVELOPMENT MODE (Native Python - Fast, no Docker) 
   const executeCmd = `python ${filePath}`;

  console.log(`Executing ${filename} in Docker...`);

  // 4. Execute the command with a strict 5-second timeout (Prevents infinite loops!)
  exec(executeCmd, { timeout: 5000 }, (error, stdout, stderr) => {
    // 5. Clean up: Delete the temporary file from the host machine immediately
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // 6. Handle the Results
    if (error) {
      // If the timeout triggered, error.killed will be true
      if (error.killed) {
        return res.json({
          error:
            "Execution Timed Out: Your code ran for more than 5 seconds (Possible infinite loop).",
        });
      }
      // Standard execution error (e.g., syntax error)
      return res.json({ error: stderr || error.message });
    }

    // If there is standard error output but the process didn't strictly fail
    if (stderr) {
      return res.json({ error: stderr });
    }

    // 7. Send the successful terminal output back to the frontend
    return res.json({ output: stdout });
  });
};);

export default router;
