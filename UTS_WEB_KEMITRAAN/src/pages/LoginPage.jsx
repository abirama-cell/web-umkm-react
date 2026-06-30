import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import API_URL from "../config/api";
import "./Auth.css";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (res.ok) {
        login(data);
        if (data.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/menu");
        }
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      setError("Kesalahan jaringan, coba lagi.");
    }
  };

  return (
    <div className="auth-container">
      <h2>Masuk ke Akun Anda</h2>
      {error && <div className="auth-error">{error}</div>}
      <form onSubmit={handleSubmit} className="auth-form">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="auth-btn">Masuk</button>
      </form>
      <p>
        Belum punya akun? <Link to="/register">Daftar sekarang</Link>
      </p>
    </div>
  );
};

export default LoginPage;
