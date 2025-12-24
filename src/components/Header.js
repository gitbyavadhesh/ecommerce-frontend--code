import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const count = cart?.products?.reduce((sum, p) => sum + (p.quantity || 0), 0) || 0;

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container-fluid">
        {/* Brand */}
        <Link className="navbar-brand fw-bold" to="/">E-Shop</Link>

        {/* Toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar links */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/products">Products</NavLink>
            </li>
            {/* <li className="nav-item">
              <NavLink className="nav-link" to="/cart">Cart ({count})</NavLink>
            </li> */}
            {user?.isAdmin && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/admin/products">Admin</NavLink>
              </li>
            )}
          </ul>

          {/* Right side buttons */}
           <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/cart">Cart ({count})</NavLink>
            </li>
            <li className="nav-item">
  <NavLink className="nav-link" to="/orders">Orders</NavLink>
</li>
          </ul>

          <div className="d-flex align-items-center">
            {user ? (
              <>
                <span className="navbar-text me-2">Hi, {user.name}</span>
                <button className="btn btn-outline-danger btn-sm" onClick={logout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink className="btn btn-outline-primary btn-sm me-2" to="/login">
                  Login
                </NavLink>
                <NavLink className="btn btn-outline-success btn-sm" to="/register">
                  Signup
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}