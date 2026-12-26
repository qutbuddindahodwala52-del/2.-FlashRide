
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  Menu,
  X,
  Zap,
  ArrowUpRight,
  LogOut,
  User,
} from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const dashboardLink =
    user?.role === "driver" ? "/driver-dashboard" : "/dashboard";

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    closeMenu();
    navigate("/login");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">
            <Zap size={21} fill="currentColor" />
          </span>

          <span>
            Flash<span className="logo-highlight">Ride</span>
          </span>
        </Link>

        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>

          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={
                location.pathname === link.path
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}

          {user ? (
            <>
              <Link
                to={dashboardLink}
                className="nav-mobile-dashboard"
                onClick={closeMenu}
              >
                Dashboard
              </Link>

              <Link
                to="/profile"
                className="nav-mobile-dashboard"
                onClick={closeMenu}
              >
                <User size={17} /> My Profile
              </Link>

              <button
                className="nav-mobile-logout"
                onClick={handleLogout}
              >
                <LogOut size={17} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="nav-mobile-login"
                onClick={closeMenu}
              >
                Login
              </Link>

              <Link
                to="/register"
                className="nav-mobile-register"
                onClick={closeMenu}
              >
                Get Started <ArrowUpRight size={17} />
              </Link>
            </>
          )}

        </nav>

        <div className="navbar-actions">
          {user ? (
            <>
              <Link to={dashboardLink} className="nav-cta">
                Dashboard <ArrowUpRight size={17} />
              </Link>

              <Link to="/profile" className="nav-profile">
                <User size={17} /> Profile
              </Link>

              <button className="nav-logout" onClick={handleLogout}>
                <LogOut size={17} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-login">
                Login
              </Link>

              <Link to="/register" className="nav-cta">
                Get Started <ArrowUpRight size={17} />
              </Link>
            </>
          )}
        </div>

        <button
          className="navbar-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
