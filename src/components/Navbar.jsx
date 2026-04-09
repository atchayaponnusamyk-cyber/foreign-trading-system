import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const traderLinks = [
    { path: "/trader/dashboard", label: "Dashboard" },
    { path: "/trader/place-order", label: "Place Order" },
    { path: "/trader/my-orders", label: "My Orders" },
  ];

  const managerLinks = [
    { path: "/manager/dashboard", label: "Dashboard" },
  ];

  const adminLinks = [
    { path: "/admin/dashboard", label: "Dashboard" },
  ];

  const getLinks = () => {
    if (user?.role === "TRADER") return traderLinks;
    if (user?.role === "MANAGER") return managerLinks;
    if (user?.role === "ADMIN") return adminLinks;
    return [];
  };

  const roleColors = {
    TRADER: "#3B82F6",
    MANAGER: "#10B981",
    ADMIN: "#8B5CF6",
  };

  return (
    <nav style={{
      background: "#1E293B",
      padding: "0 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "60px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
        <span style={{ color: "#F1F5F9", fontWeight: "700", fontSize: "18px" }}>
          💹 FX Trade
        </span>
        <div style={{ display: "flex", gap: "8px" }}>
          {getLinks().map(link => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                color: "#94A3B8",
                textDecoration: "none",
                padding: "6px 14px",
                borderRadius: "6px",
                fontSize: "14px",
              }}
              onMouseEnter={e => {
                e.target.style.background = "#334155";
                e.target.style.color = "#F1F5F9";
              }}
              onMouseLeave={e => {
                e.target.style.background = "transparent";
                e.target.style.color = "#94A3B8";
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <span style={{
          background: roleColors[user?.role],
          color: "#fff",
          padding: "4px 10px",
          borderRadius: "20px",
          fontSize: "12px",
          fontWeight: "600",
        }}>
          {user?.role}
        </span>
        <span style={{ color: "#94A3B8", fontSize: "14px" }}>{user?.name}</span>
        <button
          onClick={handleLogout}
          style={{
            background: "#EF4444",
            color: "#fff",
            border: "none",
            padding: "6px 14px",
            borderRadius: "6px",
            fontSize: "13px",
            cursor: "pointer",
            fontWeight: "500",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;