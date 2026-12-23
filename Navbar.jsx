import { Link, useNavigate, useLocation } from "react-router-dom";
import { getToken, getStoredUser, clearAuth } from "../api.js";

export default function Navbar() {
  const navigate = useNavigate();
  useLocation(); // re-render on route change so login state stays fresh
  const loggedIn = Boolean(getToken());
  const user = getStoredUser();

  const handleLogout = () => {
    clearAuth();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        Smart Study Planner
      </Link>
      <nav>
        {loggedIn ? (
          <>
            <span className="hello">Hi, {user?.name}</span>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/sessions/new">Add Session</Link>
            <button className="btn btn-light" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
