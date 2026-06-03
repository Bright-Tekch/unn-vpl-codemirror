import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Import your newly created modular components
import Editor from "../components/Editor";
import TerminalOutput from "../components/TerminalOutput";

export default function LabWorkspace() {
  const { labId } = useParams();
  const navigate = useNavigate();

  // Unique local storage key for this specific assignment
  const storageKey = `vpl_draft_${labId}`;
  const savedCode =
    localStorage.getItem(storageKey) || "# Write your Python code here...";

  // Application State
  const [code, setCode] = useState(savedCode);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Network listener for Offline-First PWA capabilities
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Save to state and local storage instantly on every keystroke
  const handleEditorChange = (value) => {
    setCode(value);
    localStorage.setItem(storageKey, value);
  };

  // Execution Engine Trigger
  const handleRunCode = async () => {
    if (!isOnline) {
      setOutput(
        "NETWORK DISCONNECTED:\nYou are offline. Your code is saved locally on your device and will be ready to execute when connection is restored.",
      );
      return;
    }

    setIsRunning(true);
    setOutput("Spawning isolated Docker container... Executing...");

    try {
      const response = await fetch("/api/code/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: "python", code }),
      });

      const data = await response.json();
      setOutput(data.output || data.error);
    } catch (error) {
      setOutput(
        "Server error. Check if your Node.js backend is currently running.",
      );
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        fontFamily: "sans-serif",
      }}
    >
      {/* Top Navigation & Status Bar */}
      <header
        style={{
          padding: "1rem",
          background: "#1e1e1e",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #333",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              padding: "6px 12px",
              cursor: "pointer",
              background: "#333",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            ← Back
          </button>
          <h2 style={{ margin: 0, fontSize: "1.2rem" }}>
            Lab Workspace: {labId}
          </h2>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <span
            style={{
              color: isOnline ? "#4CAF50" : "#F44336",
              fontWeight: "bold",
              fontSize: "0.9rem",
            }}
          >
            {isOnline
              ? "🟢 Online - Synced"
              : "🔴 Offline Mode - Changes Saved"}
          </span>

          <button
            onClick={handleRunCode}
            disabled={isRunning}
            style={{
              padding: "8px 20px",
              background: isRunning ? "#555" : "#007ACC",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: isRunning ? "not-allowed" : "pointer",
              fontWeight: "bold",
            }}
          >
            {isRunning ? "Running..." : "Run Code"}
          </button>
        </div>
      </header>

      {/* Main Split-Screen Workspace */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Left Side: Dynamic CodeMirror Component */}
        <div style={{ flex: 2, borderRight: "2px solid #333" }}>
          <Editor
            value={code}
            onChange={handleEditorChange}
            language="python"
          />
        </div>

        {/* Right Side: Reusable Terminal Component */}
        <div style={{ flex: 1 }}>
          <TerminalOutput output={output} isRunning={isRunning} />
        </div>
      </div>
    </div>
  );
}
