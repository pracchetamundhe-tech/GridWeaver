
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
        <a className="selected" href="#overview">◈ &nbsp; Overview</a>
        <a href="#network">⌘ &nbsp; Grid Network</a>
        <a href="#batteries">▣ &nbsp; Battery Systems</a>
        <a href="#devices">▦ &nbsp; IoT Devices</a>
        <a href="#events">◷ &nbsp; Event Timeline</a>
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
