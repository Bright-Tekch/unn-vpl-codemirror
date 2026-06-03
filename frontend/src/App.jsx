import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { vscodeDark } from "@uiw/codemirror-theme-vscode";

export default function LabWorkspace() {
  const { labId } = useParams(); // Gets the ID from the URL
  const navigate = useNavigate();

  // Give each assignment its own unique local storage key!
  const storageKey = `vpl_draft_${labId}`;
  const savedCode =
    localStorage.getItem(storageKey) || "# Write your Python code here...";

  const [code, setCode] = useState(savedCode);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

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

  const handleEditorChange = (value) => {
    setCode(value);
    localStorage.setItem(storageKey, value); // Save to the specific lab's storage
  };

  const handleRunCode = async () => {
    if (!isOnline) {
      setOutput(
        "NETWORK DISCONNECTED:\nYou are offline. Your code is saved locally.",
      );
      return;
    }
    setIsRunning(true);
    setOutput("Executing...");
    try {
      const response = await fetch("/api/code/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: "python", code }),
      });
      const data = await response.json();
      setOutput(data.output || data.error);
    } catch (error) {
      setOutput("Server error.");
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
      <header
        style={{
          padding: "1rem",
          background: "#1e1e1e",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <button
            onClick={() => navigate("/dashboard")}
            style={{ padding: "5px 10px", cursor: "pointer" }}
          >
            ← Back
          </button>
          <h2 style={{ margin: 0 }}>Lab: {labId}</h2>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <small style={{ color: isOnline ? "#4CAF50" : "#F44336" }}>
            {isOnline ? "Online" : "Offline Mode"}
          </small>
          <button
            onClick={handleRunCode}
            disabled={isRunning}
            style={{
              padding: "8px 16px",
              background: "#007ACC",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {isRunning ? "Running..." : "Run Code"}
          </button>
        </div>
      </header>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <div style={{ flex: 2, borderRight: "2px solid #333" }}>
          <CodeMirror
            value={code}
            height="100%"
            theme={vscodeDark}
            extensions={[python()]}
            onChange={handleEditorChange}
          />
        </div>
        <div
          style={{
            flex: 1,
            padding: "1rem",
            background: "#000",
            color: "#00ff00",
            overflowY: "auto",
          }}
        >
          <h3 style={{ marginTop: 0, color: "#aaa", fontSize: "0.9rem" }}>
            Terminal
          </h3>
          <pre style={{ whiteSpace: "pre-wrap", fontFamily: "monospace" }}>
            {output}
          </pre>
        </div>
      </div>
    </div>
  );
}
