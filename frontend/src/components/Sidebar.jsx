import { NavLink } from "react-router-dom";

function Sidebar({ storm }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo">ϟ</div>
        <div>
          <h2>GRIDWEAVER</h2>
          <small>ENERGY INTELLIGENCE</small>
        </div>
      </div>

      <p className="side-heading">CONTROL SYSTEM</p>

      <nav className="navigation">
        <NavLink to="/" end>◈ &nbsp; Overview</NavLink>
        <NavLink to="/network">⌘ &nbsp; Grid Network</NavLink>
        <NavLink to="/batteries">▣ &nbsp; Battery Systems</NavLink>
        <NavLink to="/devices">▦ &nbsp; IoT Devices</NavLink>
        <NavLink to="/events">◷ &nbsp; Events & Alerts</NavLink>
        <NavLink to="/analytics">◉ &nbsp; Energy Analytics</NavLink>
      </nav>

      <div className="sidebar-status">
        <span className="pulse-dot"></span>
        <div>
          <strong>
            {storm ? "STORM DETECTED" : "GRID CONNECTED"}
          </strong>
          <small>
            {storm ? "Emergency simulation" : "All systems operational"}
          </small>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;