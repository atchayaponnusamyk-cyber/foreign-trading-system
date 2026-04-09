import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { users } from "../api/mockApi";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "TRADER" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
    if (!form.name || !form.email || !form.password) {
      setError("All fields are required");
      return;
    }
    const exists = users.find(u => u.email === form.email);
    if (exists) {
      setError("Email already registered");
      return;
    }
    const newUser = { id: users.length + 1, ...form };
    users.push(newUser);
    setSuccess("Registered successfully! Redirecting to login...");
    setError("");
    setTimeout(() => navigate("/login"), 2000);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1E293B 0%, #0F172A 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <div style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "40px",
        width: "100%",
        maxWidth: "400px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
      }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ fontSize: "32px", marginBottom: "8px" }}>📝</div>
          <h2 style={{ margin: 0, fontSize: "24px", color: "#1E293B" }}>Create Account</h2>
          <p style={{ margin: "4px 0 0", color: "#64748B", fontSize: "14px" }}>
            Join FX Trade System
          </p>
        </div>

        {error && (
          <div style={{
            background: "#FEE2E2", color: "#991B1B",
            padding: "10px 14px", borderRadius: "8px",
            fontSize: "13px", marginBottom: "16px",
          }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{
            background: "#D1FAE5", color: "#065F46",
            padding: "10px 14px", borderRadius: "8px",
            fontSize: "13px", marginBottom: "16px",
          }}>
            {success}
          </div>
        )}

        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>
            Full Name
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            style={{
              width: "100%", padding: "10px 14px", marginTop: "6px",
              border: "1px solid #E2E8F0", borderRadius: "8px",
              fontSize: "14px", outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>
            Email
          </label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            style={{
              width: "100%", padding: "10px 14px", marginTop: "6px",
              border: "1px solid #E2E8F0", borderRadius: "8px",
              fontSize: "14px", outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>
            Password
          </label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            style={{
              width: "100%", padding: "10px 14px", marginTop: "6px",
              border: "1px solid #E2E8F0", borderRadius: "8px",
              fontSize: "14px", outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ marginBottom: "24px" }}>
          <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>
            Role
          </label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            style={{
              width: "100%", padding: "10px 14px", marginTop: "6px",
              border: "1px solid #E2E8F0", borderRadius: "8px",
              fontSize: "14px", outline: "none", boxSizing: "border-box",
              background: "#fff",
            }}
          >
            <option value="TRADER">Trader</option>
            <option value="MANAGER">Manager</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>

        <button
          onClick={handleRegister}
          style={{
            width: "100%", padding: "12px",
            background: "#10B981", color: "#fff",
            border: "none", borderRadius: "8px",
            fontSize: "15px", fontWeight: "600", cursor: "pointer",
          }}
        >
          Create Account
        </button>

        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "13px", color: "#64748B" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#3B82F6", fontWeight: "600" }}>
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;