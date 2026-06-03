import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleFakeLogin = (e) => {
    e.preventDefault();
    // Later, you will add the actual fetch() call to '/api/auth/login' here
    navigate("/dashboard");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontFamily: "sans-serif",
        background: "#f4f4f9",
      }}
    >
      <form
        onSubmit={handleFakeLogin}
        style={{
          background: "white",
          padding: "2rem",
          borderRadius: "8px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          width: "300px",
        }}
      >
        <h2 style={{ textAlign: "center", margin: "0 0 10px 0" }}>
          UNN VPL Login
        </h2>
        <input
          type="text"
          placeholder="Matriculation Number"
          required
          style={{
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        <input
          type="password"
          placeholder="Password"
          required
          style={{
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px",
            background: "#007ACC",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}
