import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/mockApi";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }
    const user = loginUser(email, password);
    if (!user) {
      setError("Invalid email or password");
      return;
    }
    login(user);
    if (user.role === "TRADER") navigate("/trader/dashboard");
    if (user.role === "MANAGER") navigate("/manager/dashboard");
    if (user.role === "ADMIN") navigate("/admin/dashboard");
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
          <div style={{ fontSize: "32px", marginBottom: "8px" }}>💹</div>
          <h2 style={{ margin: 0, fontSize: "24px", color: "#1E293B" }}>FX Trade</h2>
          <p style={{ margin: "4px 0 0", color: "#64748B", fontSize: "14px" }}>
            Foreign Trading System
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

        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter your email"
            style={{
              width: "100%", padding: "10px 14px", marginTop: "6px",
              border: "1px solid #E2E8F0", borderRadius: "8px",
              fontSize: "14px", outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ marginBottom: "24px" }}>
          <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>
            Password
          </label>
          <div style={{ position: "relative", marginTop: "6px" }}>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              style={{
                width: "100%", padding: "10px 44px 10px 14px",
                border: "1px solid #E2E8F0", borderRadius: "8px",
                fontSize: "14px", outline: "none", boxSizing: "border-box",
              }}
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute", right: "12px", top: "50%",
                transform: "translateY(-50%)",
                background: "none", border: "none",
                cursor: "pointer", fontSize: "18px", padding: 0,
                color: "#64748B",
              }}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>
        </div>

        <button
          onClick={handleLogin}
          style={{
            width: "100%", padding: "12px",
            background: "#3B82F6", color: "#fff",
            border: "none", borderRadius: "8px",
            fontSize: "15px", fontWeight: "600", cursor: "pointer",
          }}
        >
          Sign In
        </button>

        <div style={{
          marginTop: "24px", padding: "16px",
          background: "#F8FAFC", borderRadius: "8px",
          fontSize: "12px", color: "#64748B",
        }}>
          <div style={{ fontWeight: "600", marginBottom: "8px" }}>Test Accounts:</div>
          <div>Trader: trader@gmail.com / trader123</div>
          <div>Manager: manager@gmail.com / manager123</div>
          <div>Admin: admin@gmail.com / admin123</div>
        </div>
      </div>
    </div>
  );
};

export default Login;