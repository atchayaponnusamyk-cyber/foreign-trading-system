import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { orders } from "../../api/mockApi";
import StatusBadge from "../../components/StatusBadge";

const ManagerDashboard = () => {
  const navigate = useNavigate();
  const [orderList, setOrderList] = useState([...orders]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");

  const filtered = orderList.filter(order => {
    const matchSearch =
      order.traderName.toLowerCase().includes(search.toLowerCase()) ||
      order.fromCurrency.toLowerCase().includes(search.toLowerCase()) ||
      order.toCurrency.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "ALL" || order.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const stats = [
    { label: "Total Orders", value: orderList.length, color: "#3B82F6" },
    { label: "Pending", value: orderList.filter(o => o.status === "PENDING").length, color: "#F59E0B" },
    { label: "Approved", value: orderList.filter(o => o.status === "APPROVED").length, color: "#10B981" },
    { label: "Rejected", value: orderList.filter(o => o.status === "REJECTED").length, color: "#EF4444" },
  ];

  const filterButtons = ["ALL", "PENDING", "APPROVED", "REJECTED", "CANCELLED"];
  const filterColors = {
    ALL: "#3B82F6",
    PENDING: "#F59E0B",
    APPROVED: "#10B981",
    REJECTED: "#EF4444",
    CANCELLED: "#64748B",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F1F5F9" }}>
      <Navbar />
      <div style={{ padding: "32px", maxWidth: "1200px", margin: "0 auto" }}>

        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ margin: 0, fontSize: "24px", color: "#1E293B" }}>Manager Dashboard</h1>
          <p style={{ margin: "4px 0 0", color: "#64748B" }}>
            Review and manage all trade orders
          </p>
        </div>

        {/* Stats */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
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

        {/* Orders Table */}
        <div style={{
          background: "#fff", borderRadius: "12px",
          padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}>
          {/* Search + Filter + Refresh */}
          <div style={{
            display: "flex", gap: "12px",
            alignItems: "center", marginBottom: "20px",
            flexWrap: "wrap",
          }}>
            <input
              type="text"
              placeholder="Search by trader, currency..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                flex: 1, minWidth: "200px",
                padding: "9px 14px",
                border: "1px solid #E2E8F0", borderRadius: "8px",
                fontSize: "14px", outline: "none",
              }}
            />
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {filterButtons.map(f => (
                <button
                  key={f}
                  onClick={() => setFilterStatus(f)}
                  style={{
                    padding: "7px 14px",
                    borderRadius: "20px",
                    border: "2px solid",
                    borderColor: filterStatus === f ? filterColors[f] : "#E2E8F0",
                    background: filterStatus === f ? filterColors[f] : "#fff",
                    color: filterStatus === f ? "#fff" : "#64748B",
                    fontSize: "12px", fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
            <button
              onClick={() => setOrderList([...orders])}
              style={{
                background: "#3B82F6", color: "#fff",
                border: "none", padding: "9px 16px",
                borderRadius: "8px", fontSize: "13px",
                cursor: "pointer", fontWeight: "600",
              }}
            >
              Refresh
            </button>
          </div>

          {/* Results count */}
          <div style={{ fontSize: "12px", color: "#94A3B8", marginBottom: "12px" }}>
            Showing {filtered.length} of {orderList.length} orders
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
            <thead>
              <tr style={{ background: "#F8FAFC" }}>
                {["#", "Trader", "Type", "From", "To", "Amount", "Total", "Status", "Date", "Action"].map(h => (
                  <th key={h} style={{
                    padding: "10px 14px", textAlign: "left",
                    color: "#64748B", fontWeight: "600", fontSize: "12px",
                    borderBottom: "1px solid #E2E8F0",
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="10" style={{
                    textAlign: "center", padding: "40px",
                    color: "#94A3B8", fontSize: "14px",
                  }}>
                    No orders found
                  </td>
                </tr>
              ) : (
                filtered.map(order => (
                  <tr key={order.id}
                    style={{ borderBottom: "1px solid #F1F5F9" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#F8FAFC"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    <td style={{ padding: "12px 14px", color: "#94A3B8" }}>#{order.id}</td>
                    <td style={{ padding: "12px 14px", fontWeight: "600" }}>{order.traderName}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{
                        color: order.type === "BUY" ? "#3B82F6" : "#8B5CF6",
                        fontWeight: "700", fontSize: "12px",
                        background: order.type === "BUY" ? "#EFF6FF" : "#F5F3FF",
                        padding: "3px 10px", borderRadius: "20px",
                      }}>
                        {order.type}
                      </span>
                    </td>
                    <td style={{ padding: "12px 14px", fontWeight: "600" }}>{order.fromCurrency}</td>
                    <td style={{ padding: "12px 14px", fontWeight: "600" }}>{order.toCurrency}</td>
                    <td style={{ padding: "12px 14px" }}>{order.amount.toLocaleString()}</td>
                    <td style={{ padding: "12px 14px", fontWeight: "600", color: "#10B981" }}>
                      {order.total.toLocaleString()}
                    </td>
                    <td style={{ padding: "12px 14px" }}><StatusBadge status={order.status} /></td>
                    <td style={{ padding: "12px 14px", color: "#94A3B8", fontSize: "12px" }}>{order.date}</td>
                    <td style={{ padding: "12px 14px" }}>
                      {order.status === "PENDING" ? (
                        <button
                          onClick={() => navigate(`/manager/order/${order.id}`)}
                          style={{
                            background: "#3B82F6", color: "#fff",
                            border: "none", padding: "6px 14px",
                            borderRadius: "6px", fontSize: "12px",
                            cursor: "pointer", fontWeight: "600",
                          }}
                        >
                          Review
                        </button>
                      ) : (
                        <span style={{ color: "#CBD5E1", fontSize: "12px" }}>Done</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;