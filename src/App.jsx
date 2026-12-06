import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import MealList from "./pages/user/MealList";
import Cart from "./pages/user/Cart";
import MyOrders from "./pages/user/MyOrders";
import ManageMeals from "./pages/admin/ManageMeals";
import AllOrders from "./pages/admin/AllOrders";

function Home() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === "ADMIN" ? "/admin/meals" : "/meals"} replace />;
}

export default function App() {
  return (
    <>
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/meals" element={<ProtectedRoute role="USER"><MealList /></ProtectedRoute>} />
          <Route path="/cart" element={<ProtectedRoute role="USER"><Cart /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute role="USER"><MyOrders /></ProtectedRoute>} />

          <Route path="/admin/meals" element={<ProtectedRoute role="ADMIN"><ManageMeals /></ProtectedRoute>} />
          <Route path="/admin/orders" element={<ProtectedRoute role="ADMIN"><AllOrders /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
