import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";

import TraderDashboard from "./pages/trader/TraderDashboard";
import PlaceOrder from "./pages/trader/PlaceOrder";
import MyOrders from "./pages/trader/MyOrders";

import ManagerDashboard from "./pages/manager/ManagerDashboard";
import OrderDetail from "./pages/manager/OrderDetail";

import AdminDashboard from "./pages/admin/AdminDashboard";

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/trader/dashboard" element={
            <ProtectedRoute allowedRoles={["TRADER"]}>
              <TraderDashboard />
            </ProtectedRoute>
          } />
          <Route path="/trader/place-order" element={
            <ProtectedRoute allowedRoles={["TRADER"]}>
              <PlaceOrder />
            </ProtectedRoute>
          } />
          <Route path="/trader/my-orders" element={
            <ProtectedRoute allowedRoles={["TRADER"]}>
              <MyOrders />
            </ProtectedRoute>
          } />

          <Route path="/manager/dashboard" element={
            <ProtectedRoute allowedRoles={["MANAGER"]}>
              <ManagerDashboard />
            </ProtectedRoute>
          } />
          <Route path="/manager/order/:id" element={
            <ProtectedRoute allowedRoles={["MANAGER"]}>
              <OrderDetail />
            </ProtectedRoute>
          } />

          <Route path="/admin/dashboard" element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;