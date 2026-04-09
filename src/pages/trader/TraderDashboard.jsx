import Navbar from "../../components/Navbar";
import { exchangeRates, orders } from "../../api/mockApi";
import { useAuth } from "../../context/AuthContext";
import StatusBadge from "../../components/StatusBadge";

const TraderDashboard = () => {
  const { user } = useAuth();
  const myOrders = orders.filter(o => o.traderId === user.id);

  const stats = [
    { label: "Total Orders", value: myOrders.length, color: "#3B82F6" },
    { label: "Pending", value: myOrders.filter(o => o.status === "PENDING").length, color: "#F59E0B" },
    { label: "Approved", value: myOrders.filter(o => o.status === "APPROVED").length, color: "#10B981" },
    { label: "Rejected", value: myOrders.filter(o => o.status === "REJECTED").length, color: "#EF4444" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#F1F5F9" }}>
      <Navbar />
      <div style={{ padding: "32px", maxWidth: "1200px", margin: "0 auto" }}>

        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ margin: 0, fontSize: "24px", color: "#1E293B" }}>
            Welcome back, {user.name} 👋
          </h1>
          <p style={{ margin: "4px 0 0", color: "#64748B" }}>
            Here's your trading overview
          </p>
        </div>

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

        <div style={{
          background: "#fff", borderRadius: "12px",
          padding: "24px", marginBottom: "32px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}>
          <h2 style={{ margin: "0 0 20px", fontSize: "16px", color: "#1E293B" }}>
            Live Exchange Rates
          </h2>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px",
          }}>
            {exchangeRates.map(rate => (
              <div key={rate.pair} style={{
                background: "#F8FAFC", borderRadius: "10px",
                padding: "16px", border: "1px solid #E2E8F0",
              }}>
                <div style={{ fontSize: "13px", color: "#64748B", marginBottom: "6px" }}>
                  {rate.pair}
                </div>
                <div style={{ fontSize: "22px", fontWeight: "700", color: "#1E293B" }}>
                  {rate.rate}
                </div>
                <div style={{
                  fontSize: "12px", marginTop: "4px",
                  color: rate.change >= 0 ? "#10B981" : "#EF4444",
                  fontWeight: "600",
                }}>
                  {rate.change >= 0 ? "▲" : "▼"} {Math.abs(rate.change)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          background: "#fff", borderRadius: "12px",
          padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}>
          <h2 style={{ margin: "0 0 20px", fontSize: "16px", color: "#1E293B" }}>
            Recent Orders
          </h2>
          {myOrders.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px", color: "#94A3B8" }}>
              No orders yet. Place your first order!
            </div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
              <thead>
                <tr style={{ background: "#F8FAFC" }}>
                  {["#", "From", "To", "Amount", "Rate", "Total", "Type", "Status", "Date"].map(h => (
                    <th key={h} style={{
                      padding: "10px 14px", textAlign: "left",
                      color: "#64748B", fontWeight: "600", fontSize: "12px",
                      borderBottom: "1px solid #E2E8F0",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {myOrders.map(order => (
                  <tr key={order.id}
                    style={{ borderBottom: "1px solid #F1F5F9" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#F8FAFC"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    <td style={{ padding: "12px 14px", color: "#64748B" }}>{order.id}</td>
                    <td style={{ padding: "12px 14px", fontWeight: "600" }}>{order.fromCurrency}</td>
                    <td style={{ padding: "12px 14px", fontWeight: "600" }}>{order.toCurrency}</td>
                    <td style={{ padding: "12px 14px" }}>{order.amount.toLocaleString()}</td>
                    <td style={{ padding: "12px 14px" }}>{order.rate}</td>
                    <td style={{ padding: "12px 14px", fontWeight: "600" }}>{order.total.toLocaleString()}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{
                        color: order.type === "BUY" ? "#3B82F6" : "#8B5CF6",
                        fontWeight: "600",
                      }}>{order.type}</span>
                    </td>
                    <td style={{ padding: "12px 14px" }}><StatusBadge status={order.status} /></td>
                    <td style={{ padding: "12px 14px", color: "#64748B" }}>{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default TraderDashboard;