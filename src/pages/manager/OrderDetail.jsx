import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { orders, updateOrderStatus } from "../../api/mockApi";
import StatusBadge from "../../components/StatusBadge";
import { useState } from "react";

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = orders.find(o => o.id === parseInt(id));
  const [status, setStatus] = useState(order?.status);

  if (!order) {
    return (
      <div style={{ minHeight: "100vh", background: "#F1F5F9" }}>
        <Navbar />
        <div style={{ padding: "32px", textAlign: "center", color: "#64748B" }}>
          Order not found.
        </div>
      </div>
    );
  }

  const handleAction = (action) => {
    updateOrderStatus(order.id, action);
    setStatus(action);
    setTimeout(() => navigate("/manager/dashboard"), 1500);
  };

  const fields = [
    { label: "Order ID", value: `#${order.id}` },
    { label: "Trader Name", value: order.traderName },
    { label: "Order Type", value: order.type },
    { label: "From Currency", value: order.fromCurrency },
    { label: "To Currency", value: order.toCurrency },
    { label: "Amount", value: order.amount.toLocaleString() },
    { label: "Exchange Rate", value: order.rate },
    { label: "Total Value", value: order.total.toLocaleString() },
    { label: "Date", value: order.date },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#F1F5F9" }}>
      <Navbar />
      <div style={{ padding: "32px", maxWidth: "600px", margin: "0 auto" }}>

        <div style={{ marginBottom: "28px" }}>
          <button
            onClick={() => navigate("/manager/dashboard")}
            style={{
              background: "none", border: "none",
              color: "#3B82F6", cursor: "pointer",
              fontSize: "14px", padding: 0,
              marginBottom: "12px", fontWeight: "600",
            }}
          >
            ← Back to Dashboard
          </button>
          <h1 style={{ margin: 0, fontSize: "24px", color: "#1E293B" }}>Order Detail</h1>
          <p style={{ margin: "4px 0 0", color: "#64748B" }}>
            Review and approve or reject this order
          </p>
        </div>

        <div style={{
          background: "#fff", borderRadius: "12px",
          padding: "32px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}>

          {/* Status Banner */}
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "center", marginBottom: "24px",
            padding: "14px 18px", background: "#F8FAFC",
            borderRadius: "10px", border: "1px solid #E2E8F0",
          }}>
            <span style={{ fontSize: "14px", fontWeight: "600", color: "#1E293B" }}>
              Current Status
            </span>
            <StatusBadge status={status} />
          </div>

          {/* Order Fields */}
          <div style={{ marginBottom: "28px" }}>
            {fields.map(field => (
              <div key={field.label} style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", padding: "12px 0",
                borderBottom: "1px solid #F1F5F9",
              }}>
                <span style={{ fontSize: "13px", color: "#64748B" }}>{field.label}</span>
                <span style={{ fontSize: "14px", fontWeight: "600", color: "#1E293B" }}>
                  {field.value}
                </span>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          {status === "PENDING" ? (
            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={() => handleAction("APPROVED")}
                style={{
                  flex: 1, padding: "12px",
                  background: "#10B981", color: "#fff",
                  border: "none", borderRadius: "8px",
                  fontSize: "15px", fontWeight: "600", cursor: "pointer",
                }}
              >
                Approve Order
              </button>
              <button
                onClick={() => handleAction("REJECTED")}
                style={{
                  flex: 1, padding: "12px",
                  background: "#EF4444", color: "#fff",
                  border: "none", borderRadius: "8px",
                  fontSize: "15px", fontWeight: "600", cursor: "pointer",
                }}
              >
                Reject Order
              </button>
            </div>
          ) : (
            <div style={{
              textAlign: "center", padding: "16px",
              background: "#F8FAFC", borderRadius: "8px",
              color: "#64748B", fontSize: "14px",
            }}>
              This order has already been <strong>{status}</strong>.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;