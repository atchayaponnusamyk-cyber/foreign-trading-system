import { useState } from "react";
import Navbar from "../../components/Navbar";
import { exchangeRates, placeOrder } from "../../api/mockApi";
import { useAuth } from "../../context/AuthContext";

const PlaceOrder = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    fromCurrency: "USD",
    toCurrency: "INR",
    amount: "",
    type: "BUY",
  });
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const currencies = ["USD", "EUR", "GBP", "JPY", "INR", "AED"];

  const getRate = () => {
    const pair = `${form.fromCurrency}/${form.toCurrency}`;
    const found = exchangeRates.find(r => r.pair === pair);
    return found ? found.rate : null;
  };

  const rate = getRate();
  const total = rate && form.amount ? (rate * parseFloat(form.amount)).toFixed(2) : 0;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.amount || parseFloat(form.amount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }
    if (form.fromCurrency === form.toCurrency) {
      setError("From and To currencies cannot be the same");
      return;
    }
    if (!rate) {
      setError("Exchange rate not available for this pair");
      return;
    }

    placeOrder({
      traderId: user.id,
      traderName: user.name,
      fromCurrency: form.fromCurrency,
      toCurrency: form.toCurrency,
      amount: parseFloat(form.amount),
      rate: rate,
      total: parseFloat(total),
      type: form.type,
    });

    setSuccess("Order placed successfully! Awaiting manager approval.");
    setError("");
    setForm({ fromCurrency: "USD", toCurrency: "INR", amount: "", type: "BUY" });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F1F5F9" }}>
      <Navbar />
      <div style={{ padding: "32px", maxWidth: "600px", margin: "0 auto" }}>

        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ margin: 0, fontSize: "24px", color: "#1E293B" }}>Place Order</h1>
          <p style={{ margin: "4px 0 0", color: "#64748B" }}>
            Create a new currency trade order
          </p>
        </div>

        <div style={{
          background: "#fff", borderRadius: "12px",
          padding: "32px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        }}>

          {error && (
            <div style={{
              background: "#FEE2E2", color: "#991B1B",
              padding: "10px 14px", borderRadius: "8px",
              fontSize: "13px", marginBottom: "20px",
            }}>{error}</div>
          )}

          {success && (
            <div style={{
              background: "#D1FAE5", color: "#065F46",
              padding: "10px 14px", borderRadius: "8px",
              fontSize: "13px", marginBottom: "20px",
            }}>{success}</div>
          )}

          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>
              Order Type
            </label>
            <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
              {["BUY", "SELL"].map(type => (
                <button
                  key={type}
                  onClick={() => setForm({ ...form, type })}
                  style={{
                    flex: 1, padding: "10px",
                    border: "2px solid",
                    borderColor: form.type === type
                      ? (type === "BUY" ? "#3B82F6" : "#8B5CF6")
                      : "#E2E8F0",
                    borderRadius: "8px",
                    background: form.type === type
                      ? (type === "BUY" ? "#EFF6FF" : "#F5F3FF")
                      : "#fff",
                    color: form.type === type
                      ? (type === "BUY" ? "#3B82F6" : "#8B5CF6")
                      : "#64748B",
                    fontWeight: "600", cursor: "pointer", fontSize: "14px",
                  }}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>
              From Currency
            </label>
            <select
              name="fromCurrency"
              value={form.fromCurrency}
              onChange={handleChange}
              style={{
                width: "100%", padding: "10px 14px", marginTop: "6px",
                border: "1px solid #E2E8F0", borderRadius: "8px",
                fontSize: "14px", outline: "none",
                boxSizing: "border-box", background: "#fff",
              }}
            >
              {currencies.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>
              To Currency
            </label>
            <select
              name="toCurrency"
              value={form.toCurrency}
              onChange={handleChange}
              style={{
                width: "100%", padding: "10px 14px", marginTop: "6px",
                border: "1px solid #E2E8F0", borderRadius: "8px",
                fontSize: "14px", outline: "none",
                boxSizing: "border-box", background: "#fff",
              }}
            >
              {currencies.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>
              Amount
            </label>
            <input
              name="amount"
              type="number"
              value={form.amount}
              onChange={handleChange}
              placeholder="Enter amount"
              style={{
                width: "100%", padding: "10px 14px", marginTop: "6px",
                border: "1px solid #E2E8F0", borderRadius: "8px",
                fontSize: "14px", outline: "none", boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{
            background: "#F8FAFC", borderRadius: "10px",
            padding: "16px", marginBottom: "24px",
            border: "1px solid #E2E8F0",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ fontSize: "13px", color: "#64748B" }}>Exchange Rate</span>
              <span style={{ fontSize: "13px", fontWeight: "600", color: "#1E293B" }}>
                {rate ? rate : "N/A"}
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: "13px", color: "#64748B" }}>Estimated Total</span>
              <span style={{ fontSize: "16px", fontWeight: "700", color: "#10B981" }}>
                {total ? Number(total).toLocaleString() : "0"} {form.toCurrency}
              </span>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            style={{
              width: "100%", padding: "12px",
              background: form.type === "BUY" ? "#3B82F6" : "#8B5CF6",
              color: "#fff", border: "none", borderRadius: "8px",
              fontSize: "15px", fontWeight: "600", cursor: "pointer",
            }}
          >
            {form.type === "BUY" ? "Place Buy Order" : "Place Sell Order"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;