import { useState } from "react";
import Navbar from "../../components/Navbar";
import { orders, users, deleteUser } from "../../api/mockApi";
import StatusBadge from "../../components/StatusBadge";

const AdminDashboard = () => {
  const [userList, setUserList] = useState([...users]);
  const [deletingId, setDeletingId] = useState(null);
  const [filterRole, setFilterRole] = useState("ALL");
  const [search, setSearch] = useState("");

  const totalVolume = orders
    .filter(o => o.status === "APPROVED")
    .reduce((sum, o) => sum + o.total, 0);

  const stats = [
    { label: "Total Users", value: userList.length, color: "#8B5CF6" },
    { label: "Total Orders", value: orders.length, color: "#3B82F6" },
    { label: "Approved", value: orders.filter(o => o.status === "APPROVED").length, color: "#10B981" },
    { label: "Pending", value: orders.filter(o => o.status === "PENDING").length, color: "#F59E0B" },
    { label: "Rejected", value: orders.filter(o => o.status === "REJECTED").length, color: "#EF4444" },
    { label: "Trade Volume", value: `₹${totalVolume.toLocaleString()}`, color: "#0EA5E9" },
  ];

  const roleColors = {
    TRADER: { bg: "#EFF6FF", color: "#3B82F6" },
    MANAGER: { bg: "#ECFDF5", color: "#10B981" },
    ADMIN: { bg: "#F5F3FF", color: "#8B5CF6" },
  };

  const filteredUsers = userList.filter(u => {
    const matchRole = filterRole === "ALL" || u.role === filterRole;
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    return matchRole && matchSearch;
  });

  const handleDelete = (userId) => {
    deleteUser(userId);
    setUserList([...users]);
    setDeletingId(null);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F1F5F9" }}>
      <Navbar />
      <div style={{ padding: "32px", maxWidth: "1200px", margin: "0 auto" }}>

        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ margin: 0, fontSize: "24px", color: "#1E293B" }}>Admin Dashboard</h1>
          <p style={{ margin: "4px 0 0", color: "#64748B" }}>Full system overview and control</p>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px", marginBottom: "32px",
        }}>
          {stats.map(stat => (
            <div key={stat.label} style={{
              background: "#fff", borderRadius: "12px",
              padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
              borderLeft: `4px solid ${stat.color}`,
            }}>
              <div style={{ fontSize: "28px", fontWeight: "700", color: stat.color }}>
                {stat.value}
              </div>
              <div style={{ fontSize: "13px", color: "#64748B", marginTop: "4px" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>

          {/* Users Table */}
          <div style={{
            background: "#fff", borderRadius: "12px",
            padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          }}>
            <h2 style={{ margin: "0 0 16px", fontSize: "16px", color: "#1E293B" }}>
              All Users
            </h2>

            {/* Search */}
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: "100%", padding: "9px 14px", marginBottom: "12px",
                border: "1px solid #E2E8F0", borderRadius: "8px",
                fontSize: "13px", outline: "none", boxSizing: "border-box",
              }}
            />

            {/* Role Filter */}
            <div style={{ display: "flex", gap: "6px", marginBottom: "16px" }}>
              {["ALL", "TRADER", "MANAGER", "ADMIN"].map(role => (
                <button
                  key={role}
                  onClick={() => setFilterRole(role)}
                  style={{
                    padding: "5px 12px", borderRadius: "20px",
                    border: "2px solid",
                    borderColor: filterRole === role
                      ? (roleColors[role]?.color || "#3B82F6")
                      : "#E2E8F0",
                    background: filterRole === role
                      ? (roleColors[role]?.bg || "#EFF6FF")
                      : "#fff",
                    color: filterRole === role
                      ? (roleColors[role]?.color || "#3B82F6")
                      : "#64748B",
                    fontSize: "11px", fontWeight: "600", cursor: "pointer",
                  }}
                >
                  {role}
                </button>
              ))}
            </div>

            <div style={{ fontSize: "12px", color: "#94A3B8", marginBottom: "12px" }}>
              Showing {filteredUsers.length} of {userList.length} users
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead>
                <tr style={{ background: "#F8FAFC" }}>
                  {["#", "Name", "Email", "Role", "Action"].map(h => (
                    <th key={h} style={{
                      padding: "10px 12px", textAlign: "left",
                      color: "#64748B", fontWeight: "600", fontSize: "12px",
                      borderBottom: "1px solid #E2E8F0",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{
                      textAlign: "center", padding: "32px",
                      color: "#94A3B8", fontSize: "13px",
                    }}>
                      No users found
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map(user => (
                    <tr key={user.id}
                      style={{ borderBottom: "1px solid #F1F5F9" }}
                      onMouseEnter={e => e.currentTarget.style.background = "#F8FAFC"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                    >
                      <td style={{ padding: "10px 12px", color: "#94A3B8" }}>{user.id}</td>
                      <td style={{ padding: "10px 12px", fontWeight: "600" }}>{user.name}</td>
                      <td style={{ padding: "10px 12px", color: "#64748B", fontSize: "11px" }}>
                        {user.email}
                      </td>
                      <td style={{ padding: "10px 12px" }}>
                        <span style={{
                          background: roleColors[user.role]?.bg,
                          color: roleColors[user.role]?.color,
                          padding: "3px 8px", borderRadius: "20px",
                          fontSize: "11px", fontWeight: "700",
                        }}>
                          {user.role}
                        </span>
                      </td>
                      <td style={{ padding: "10px 12px" }}>
                        {deletingId === user.id ? (
                          <div style={{ display: "flex", gap: "6px" }}>
                            <button
                              onClick={() => handleDelete(user.id)}
                              style={{
                                background: "#EF4444", color: "#fff",
                                border: "none", padding: "4px 10px",
                                borderRadius: "6px", fontSize: "11px",
                                cursor: "pointer", fontWeight: "600",
                              }}
                            >
                              Yes
                            </button>
                            <button
                              onClick={() => setDeletingId(null)}
                              style={{
                                background: "#F1F5F9", color: "#64748B",
                                border: "none", padding: "4px 10px",
                                borderRadius: "6px", fontSize: "11px",
                                cursor: "pointer", fontWeight: "600",
                              }}
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeletingId(user.id)}
                            style={{
                              background: "#FEF2F2", color: "#EF4444",
                              border: "1px solid #FECACA",
                              padding: "4px 10px", borderRadius: "6px",
                              fontSize: "11px", cursor: "pointer", fontWeight: "600",
                            }}
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* All Orders Table */}
          <div style={{
            background: "#fff", borderRadius: "12px",
            padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          }}>
            <h2 style={{ margin: "0 0 20px", fontSize: "16px", color: "#1E293B" }}>
              All Orders
            </h2>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead>
                <tr style={{ background: "#F8FAFC" }}>
                  {["#", "Trader", "Pair", "Amount", "Status"].map(h => (
                    <th key={h} style={{
                      padding: "10px 12px", textAlign: "left",
                      color: "#64748B", fontWeight: "600", fontSize: "12px",
                      borderBottom: "1px solid #E2E8F0",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}
                    style={{ borderBottom: "1px solid #F1F5F9" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#F8FAFC"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    <td style={{ padding: "10px 12px", color: "#94A3B8" }}>#{order.id}</td>
                    <td style={{ padding: "10px 12px", fontWeight: "600", fontSize: "12px" }}>
                      {order.traderName}
                    </td>
                    <td style={{ padding: "10px 12px", color: "#64748B", fontSize: "12px" }}>
                      {order.fromCurrency}/{order.toCurrency}
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: "12px" }}>
                      {order.amount.toLocaleString()}
                    </td>
                    <td style={{ padding: "10px 12px" }}>
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;