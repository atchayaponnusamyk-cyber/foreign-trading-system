import { useState } from "react";
import Navbar from "../../components/Navbar";
import { orders, cancelOrder } from "../../api/mockApi";
import { useAuth } from "../../context/AuthContext";
import StatusBadge from "../../components/StatusBadge";

const MyOrders = () => {
  const { user } = useAuth();
  const [orderList, setOrderList] = useState(orders.filter(o => o.traderId === user.id));
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [cancellingId, setCancellingId] = useState(null);

  const filtered = orderList.filter(o =>
    filterStatus === "ALL" ? true : o.status === filterStatus
  );

  const handleCancel = (orderId) => {
    cancelOrder(orderId);
    setOrderList(orders.filter(o => o.traderId === user.id));
    setCancellingId(null);
  };

  const stats = [
    { label: "Total Orders", value: orderList.length, color: "#3B82F6" },
    { label: "Approved", value: orderList.filter(o => o.status === "APPROVED").length, color: "#10B981" },
    { label: "Pending", value: orderList.filter(o => o.status === "PENDING").length, color: "#F59E0B" },
    { label: "Cancelled", value: orderList.filter(o => o.status === "CANCELLED").length, color: "#64748B" },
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
          <h1 style={{ margin: 0, fontSize: "24px", color: "#1E293B" }}>My Orders</h1>
          <p style={{ margin: "4px 0 0", color: "#64748B" }}>
            All your trade orders and their status
          </p>
        </div>

        {/* Stats */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px", marginBottom: "28px",
        }}>
          {stats.map(card => (
            <div key={card.label} style={{
              background: "#fff", borderRadius: "12px",
              padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
              borderLeft: `4px solid ${card.color}`,
            }}>
              <div style={{ fontSize: "28px", fontWeight: "700", color: card.color }}>
                {card.value}
              </div>
              <div style={{ fontSize: "13px", color: "#64748B", marginTop: "4px" }}>
                {card.label}
              </div>
            </div>
          ))}
        </div>

        {/* Orders Table */}
        <div style={{
          background: "#fff", borderRadius: "12px",
          padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}>
          {/* Filter Buttons */}
          <div style={{ display: "flex", gap: "6px", marginBottom: "20px", flexWrap: "wrap" }}>
            {filterButtons.map(f => (
              <button
                key={f}
                onClick={() => setFilterStatus(f)}
                style={{
                  padding: "7px 14px", borderRadius: "20px",
                  border: "2px solid",
                  borderColor: filterStatus === f ? filterColors[f] : "#E2E8F0",
                  background: filterStatus === f ? filterColors[f] : "#fff",
                  color: filterStatus === f ? "#fff" : "#64748B",
                  fontSize: "12px", fontWeight: "600", cursor: "pointer",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          <div style={{ fontSize: "12px", color: "#94A3B8", marginBottom: "12px" }}>
            Showing {filtered.length} of {orderList.length} orders
          </div>

          {filtered.length === 0 ? (
            <div style={{
              textAlign: "center", padding: "48px",
              color: "#94A3B8", fontSize: "14px",
            }}>
              No orders found.
            </div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
              <thead>
                <tr style={{ background: "#F8FAFC" }}>
                  {["#", "Type", "From", "To", "Amount", "Rate", "Total", "Status", "Date", "Action"].map(h => (
                    <th key={h} style={{
                      padding: "10px 14px", textAlign: "left",
                      color: "#64748B", fontWeight: "600", fontSize: "12px",
                      borderBottom: "1px solid #E2E8F0",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(order => (
                  <tr key={order.id}
                    style={{ borderBottom: "1px solid #F1F5F9" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#F8FAFC"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    <td style={{ padding: "12px 14px", color: "#94A3B8" }}>#{order.id}</td>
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
                    <td style={{ padding: "12px 14px", color: "#64748B" }}>{order.rate}</td>
                    <td style={{ padding: "12px 14px", fontWeight: "600", color: "#10B981" }}>
                      {order.total.toLocaleString()}
                    </td>
                    <td style={{ padding: "12px 14px" }}><StatusBadge status={order.status} /></td>
                    <td style={{ padding: "12px 14px", color: "#94A3B8", fontSize: "12px" }}>{order.date}</td>
                    <td style={{ padding: "12px 14px" }}>
                      {order.status === "PENDING" && (
                        <>
                          {cancellingId === order.id ? (
                            <div style={{ display: "flex", gap: "6px" }}>
                              <button
                                onClick={() => handleCancel(order.id)}
                                style={{
                                  background: "#EF4444", color: "#fff",
                                  border: "none", padding: "5px 10px",
                                  borderRadius: "6px", fontSize: "11px",
                                  cursor: "pointer", fontWeight: "600",
                                }}
                              >
                                Yes
                              </button>
                              <button
                                onClick={() => setCancellingId(null)}
                                style={{
                                  background: "#F1F5F9", color: "#64748B",
                                  border: "none", padding: "5px 10px",
                                  borderRadius: "6px", fontSize: "11px",
                                  cursor: "pointer", fontWeight: "600",
                                }}
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setCancellingId(order.id)}
                              style={{
                                background: "#FEF2F2", color: "#EF4444",
                                border: "1px solid #FECACA",
                                padding: "5px 12px", borderRadius: "6px",
                                fontSize: "12px", cursor: "pointer", fontWeight: "600",
                              }}
                            >
                              Cancel
                            </button>
                          )}
                        </>
                      )}
                      {order.status !== "PENDING" && (
                        <span style={{ color: "#CBD5E1", fontSize: "12px" }}>—</span>
                      )}
                    </td>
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

export default MyOrders;