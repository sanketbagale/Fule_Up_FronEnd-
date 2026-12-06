import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="nav">
      <NavLink to="/" className="brand">FUEL UP</NavLink>
      <nav>
        {user && !isAdmin && (
          <>
            <NavLink to="/meals">Meals</NavLink>
            <NavLink to="/orders">My orders</NavLink>
            <NavLink to="/cart">Cart{count > 0 && <span className="badge">{count}</span>}</NavLink>
          </>
        )}
        {isAdmin && (
          <>
            <NavLink to="/admin/meals">Manage meals</NavLink>
            <NavLink to="/admin/orders">All orders</NavLink>
          </>
        )}
        {user ? (
          <button className="btn ghost" onClick={handleLogout}>
            Log out ({user.fullName?.split(" ")[0]})
          </button>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register">Sign up</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
