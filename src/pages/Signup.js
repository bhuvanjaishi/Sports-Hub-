import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    // Simple validation
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // TODO: Call backend API here
    console.log({ email, password });

    alert("Signup Successful!");
    navigate("/login"); // Redirect to login page
  };

  return (
    <form onSubmit={handleSignup} style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}>
      <h2>Sign Up</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        style={{ display: "block", margin: "10px auto", padding: "10px", width: "90%" }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        style={{ display: "block", margin: "10px auto", padding: "10px", width: "90%" }}
      />
      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required
        style={{ display: "block", margin: "10px auto", padding: "10px", width: "90%" }}
      />
      <button type="submit" style={{ padding: "10px 20px", background: "#ff5722", color: "#fff", border: "none", cursor: "pointer" }}>
        Sign Up
      </button>
    </form>
  );
};

export default Signup;
