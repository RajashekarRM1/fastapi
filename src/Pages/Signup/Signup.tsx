import { useState } from "react";
import "./auth.css";

export default function Signup({ navigateToLogin }: any) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const handleSignup = () => {
    if (!username || !email || !password || !confirmPass) {
      alert("All fields are required!");
      return;
    }

    if (password !== confirmPass) {
      alert("Passwords do not match!");
      return;
    }

    const newUser = { username, email, password };
    localStorage.setItem("user", JSON.stringify(newUser));

    alert("Signup Successful! Please login.");
    navigateToLogin();
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Sign Up</h2>

        <input
          type="text"
          className="auth-input"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="email"
          className="auth-input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="auth-input"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          className="auth-input"
          placeholder="Confirm Password"
          value={confirmPass}
          onChange={(e) => setConfirmPass(e.target.value)}
        />

        <button className="auth-btn" onClick={handleSignup}>
          Sign Up
        </button>

        <p className="auth-switch">
          Already have an account?{" "}
          <span onClick={navigateToLogin}>Login</span>
        </p>
      </div>
    </div>
  );
}
