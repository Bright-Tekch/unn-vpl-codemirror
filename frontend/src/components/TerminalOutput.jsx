// TODO: Display stdout/stderr from Docker execution
export default function TerminalOutput({ output }) {
  return <pre style={{ background: '#111', padding: '1rem', color: '#00ff00' }}>{output}</pre>;
}
