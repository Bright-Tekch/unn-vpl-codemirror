export default function TerminalOutput({ output, isRunning }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "#000000",
      }}
    >
      {/* Terminal Header */}
      <div
        style={{
          padding: "10px 15px",
          background: "#1e1e1e",
          borderBottom: "1px solid #333",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3
          style={{
            margin: 0,
            color: "#aaa",
            fontSize: "0.9rem",
            textTransform: "uppercase",
            letterSpacing: "1px",
          }}
        >
          Console
        </h3>
        {isRunning && (
          <span
            style={{ color: "#007ACC", fontSize: "0.8rem", fontWeight: "bold" }}
          >
            Executing...
          </span>
        )}
      </div>

      {/* Actual Output Area */}
      <pre
        style={{
          flex: 1,
          margin: 0,
          padding: "1rem",
          color: "#00ff00",
          fontFamily: "'Courier New', Courier, monospace",
          fontSize: "0.95rem",
          lineHeight: "1.4",
          overflowY: "auto" /* Enables scrolling for long outputs */,
          whiteSpace:
            "pre-wrap" /* Ensures text wraps nicely instead of breaking the box */,
          wordWrap: "break-word",
        }}
      >
        {/* If there is no output yet, display a placeholder */}
        {output || "> Awaiting code execution..."}
      </pre>
    </div>
  );
}
