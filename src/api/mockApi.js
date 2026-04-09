export const users = [
  { id: 1, name: "John Trader", email: "trader@gmail.com", password: "trader123", role: "TRADER" },
  { id: 2, name: "Sara Manager", email: "manager@gmail.com", password: "manager123", role: "MANAGER" },
  { id: 3, name: "Root Admin", email: "admin@gmail.com", password: "admin123", role: "ADMIN" },
];

export const exchangeRates = [
  { pair: "USD/INR", rate: 83.45, change: +0.23 },
  { pair: "EUR/INR", rate: 89.72, change: -0.15 },
  { pair: "GBP/INR", rate: 105.30, change: +0.41 },
  { pair: "JPY/INR", rate: 0.56, change: -0.02 },
  { pair: "AED/INR", rate: 22.71, change: +0.10 },
  { pair: "USD/EUR", rate: 0.92, change: -0.01 },
];

export let orders = [
  { id: 1, traderId: 1, traderName: "John Trader", fromCurrency: "USD", toCurrency: "INR", amount: 5000, rate: 83.45, total: 417250, type: "BUY", status: "PENDING", date: "2024-04-01" },
  { id: 2, traderId: 1, traderName: "John Trader", fromCurrency: "EUR", toCurrency: "INR", amount: 2000, rate: 89.72, total: 179440, type: "SELL", status: "APPROVED", date: "2024-04-02" },
  { id: 3, traderId: 1, traderName: "John Trader", fromCurrency: "GBP", toCurrency: "INR", amount: 1000, rate: 105.30, total: 105300, type: "BUY", status: "REJECTED", date: "2024-04-03" },
];

export const loginUser = (email, password) => {
  return users.find(u => u.email === email && u.password === password) || null;
};

export const placeOrder = (orderData) => {
  const newOrder = {
    id: orders.length + 1,
    ...orderData,
    status: "PENDING",
    date: new Date().toISOString().split("T")[0],
  };
  orders.push(newOrder);
  return newOrder;
};

export const updateOrderStatus = (orderId, status) => {
  const order = orders.find(o => o.id === orderId);
  if (order) order.status = status;
  return order;
};

export const cancelOrder = (orderId) => {
  const order = orders.find(o => o.id === orderId);
  if (order && order.status === "PENDING") {
    order.status = "CANCELLED";
  }
  return order;
};

export const deleteUser = (userId) => {
  const index = users.findIndex(u => u.id === userId);
  if (index !== -1) users.splice(index, 1);
};