import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [matricNo, setMatricNo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Because we set up the Vite proxy, we just use the relative URL
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ matric_no: matricNo, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }

      // Save the user data to localStorage so they stay logged in
      localStorage.setItem("vpl_user", JSON.stringify(data.user));

      // Redirect to the coding lab interface
      navigate("/lab/test-assignment");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-container">
      <h2>UNN VPL Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleLogin}>
        <div>
          <label>Matriculation Number</label>
          <input
            type="text"
            placeholder="e.g. 2022/123456"
            value={matricNo}
            onChange={(e) => setMatricNo(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Log In</button>
      </form>

      <p>
        Need an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
};

export default Login;
