// TODO: CodeMirror 6 editor component
// Install: @uiw/react-codemirror @codemirror/lang-python @codemirror/theme-one-dark
export default function Editor({ value, onChange, language }) {
  return <textarea value={value} onChange={e => onChange(e.target.value)} />;
}
