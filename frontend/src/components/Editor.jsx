import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { oneDark } from "@codemirror/theme-one-dark";

export default function Editor({ value, onChange, language = "python" }) {
  // Prepare extensions based on the requested language.
  // This makes it incredibly easy to add Java or C++ in the future!
  const extensions = language === "python" ? [python()] : [];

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
