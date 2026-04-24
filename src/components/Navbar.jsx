import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navItems = [
    { to: "/", label: "Oversigt", end: true },
    { to: "/now", label: "Lige nu" },
    { to: "/history", label: "Historik" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="logo-badge">
          <i className="fas fa-bolt"></i>
        </div>

        <div className="nav-tabs">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-item${isActive ? " nav-item-active" : ""}`
              }
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        <NavLink to="/settings" className="settings-link" aria-label="Indstillinger">
          <i className="fas fa-gear"></i>
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;