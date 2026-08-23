import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="skillgraph-navbar">
      <div className="navbar-container">

        {/* Brand */}
        <button
          className="navbar-brand"
          onClick={() => navigate("/")}
        >
          <span className="brand-mark">S</span>

          <span className="brand-text">
            Skill<span>Graph</span>
          </span>
        </button>

        {/* Navigation */}
        <nav className="navbar-links">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/"
            className="nav-link"
          >
            Developers
          </NavLink>

        </nav>

        {/* Status */}
        <div className="navbar-status">
          <span></span>
          CognoDB
        </div>

      </div>
    </header>
  );
}

export default Navbar;