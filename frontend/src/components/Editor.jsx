import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { oneDark } from "@codemirror/theme-one-dark";

export default function Editor({ value, onChange, language = "python" }) {
  // Prepare extensions based on the requested language.
  // This makes it incredibly easy to add Java or C++ in the future!
  const extensions = language === "python" ? [python()] : [];

  // This is the function triggered when the student clicks "Run Code"
  const handleRunCode = async () => {
    // FIRST SNIPPET: Extract the student data from local storage
    const loggedInUser = JSON.parse(localStorage.getItem("vpl_user"));
    const studentMatricNo = loggedInUser
      ? loggedInUser.matric_no
      : "unknown_student";

    try {
      // SECOND SNIPPET: Send both the code AND the matric number to the backend
      const response = await fetch("/api/code/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: userCode, // Replace 'userCode' with whatever state variable holds your editor text
          matric_no: studentMatricNo,
        }),
      });

      const data = await response.json();

      // Update your terminal/output state with the result from the backend
      setOutput(data.output);
    } catch (error) {
      console.error("Execution failed:", error);
      setOutput("Error connecting to the execution server.");
    }
  };

  return (
    <div style={{ height: "100%", width: "100%", fontSize: "15px" }}>
      <CodeMirror
        value={value}
        height="100%"
        theme={oneDark}
        extensions={extensions}
        onChange={(val) => onChange(val)} // CodeMirror passes the raw string directly
        basicSetup={{
          lineNumbers: true,
          foldGutter: true,
          highlightActiveLine: true,
          tabSize: 4, // Standard indentation for Python
          bracketMatching: true,
        }}
      />
    </div>
  );
}
