
function Topbar({ storm }) {
  return (
    <header className="topbar">
      <div>
        <div className="eyebrow">MICROGRID / OPERATIONS</div>
        <h1>Digital Twin Control Centre</h1>
        <p>Real-time energy intelligence and grid orchestration</p>
      </div>

      <div className="system-indicator">
        <span className="pulse-dot"></span>
        {storm ? "STORM MODE" : "SYSTEM ONLINE"}
      </div>
    </header>
  );
}

export default Topbar;
