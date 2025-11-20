import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./auth.css";

export default function Login({ navigateToSignup }: any) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("user") || "{}");

    if (
      savedUser.username === username &&
      savedUser.password === password
    ) {
      alert("Login Successful!");
      navigate("/");
    } else {
      alert("Invalid username or password!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        <input
          type="text"
          className="auth-input"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="auth-input"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="auth-switch">
          Don't have an account?{" "}
          <span onClick={navigateToSignup}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}
