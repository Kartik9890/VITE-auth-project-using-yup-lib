// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  const isLoggedIn = !!localStorage.getItem("auth");

  return (
    <nav style={{ padding: "1rem", background: "#eee" }}>
      <Link to="/" style={{ marginRight: "1rem" }}>
        Login
      </Link>
      <Link to="/signup" style={{ marginRight: "1rem" }}>
        Signup
      </Link>
      {isLoggedIn && (
        <Link to="/dashboard" style={{ marginRight: "1rem" }}>
          Dashboard
        </Link>
      )}
      {isLoggedIn && <button onClick={handleLogout}>Logout</button>}
    </nav>
  );
};

export default Navbar;
