
import { useState } from "react";
import "./App.css";

const initialDevices = [
  { id: "SOL-01", name: "Solar Array North", state: "Charging", power: "18.4 kW" },
  { id: "BAT-02", name: "Battery Storage East", state: "Discharging", power: "12.2 kW" },
  { id: "SOL-03", name: "Solar Array West", state: "Charging", power: "14.8 kW" },
  { id: "BAT-04", name: "Battery Storage South", state: "Idle", power: "0.0 kW" },
];

const nodeDetails = {
  "GRID CORE": {
    id: "CORE-01",
    type: "Microgrid Controller",
    voltage: "415 V",
    current: "128 A",
    power: "48.0 kW",
    status: "Active",
    description: "Central grid coordination and energy distribution.",
  },
  "SOLAR NORTH": {
    id: "SOL-01",
    type: "Solar Generation",
    voltage: "240 V",
    current: "76 A",
    power: "18.4 kW",
    status: "Charging",
    description: "North solar array providing renewable energy.",
  },
  "SOLAR WEST": {
    id: "SOL-03",
    type: "Solar Generation",
    voltage: "230 V",
    current: "64 A",
    power: "14.8 kW",
    status: "Charging",
    description: "West solar array contributing to grid generation.",
  },
  "BATTERY EAST": {
    id: "BAT-02",
    type: "Battery Storage",
    voltage: "48 V",
    current: "42 A",
    power: "12.2 kW",
    status: "Discharging",
    description: "East battery storage supporting grid demand.",
  },
  "BATTERY SOUTH": {
    id: "BAT-04",
    type: "Battery Storage",
    voltage: "48 V",
    current: "0 A",
    power: "0.0 kW",
    status: "Idle",
    description: "South battery storage currently on standby.",
  },
};

const deviceNodeNames = {
  "SOL-01": "SOLAR NORTH",
  "SOL-03": "SOLAR WEST",
  "BAT-02": "BATTERY EAST",
  "BAT-04": "BATTERY SOUTH",
};

function App() {
  const [storm, setStorm] = useState(false);
  const [selectedNode, setSelectedNode] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const devices = storm
    ? [
        { ...initialDevices[0], state: "Fault", power: "3.2 kW" },
        { ...initialDevices[1], state: "Discharging", power: "18.6 kW" },
        { ...initialDevices[2], state: "Fault", power: "2.1 kW" },
        { ...initialDevices[3], state: "Discharging", power: "9.4 kW" },
      ]
    : initialDevices;

  const selectedDetails = selectedNode
    ? {
        ...nodeDetails[selectedNode],
        ...(storm && selectedNode === "SOLAR NORTH"
          ? { power: "3.2 kW", status: "Fault" }
          : {}),
        ...(storm && selectedNode === "SOLAR WEST"
          ? { power: "2.1 kW", status: "Fault" }
          : {}),
        ...(storm && selectedNode === "BATTERY EAST"
          ? { power: "18.6 kW", status: "Discharging" }
          : {}),
        ...(storm && selectedNode === "BATTERY SOUTH"
          ? { power: "9.4 kW", status: "Discharging" }
          : {}),
      }
    : null;

  const filteredDevices = devices.filter((device) => {
    const matchesSearch =
      device.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || device.state === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const closeDetails = () => setSelectedNode(null);

  const selectDevice = (deviceId) => {
    const nodeName = deviceNodeNames[deviceId];
    if (nodeName) setSelectedNode(nodeName);
  };

  return (
    <div className={`control-center ${storm ? "storm-mode" : ""}`}>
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
            <strong>{storm ? "STORM DETECTED" : "GRID CONNECTED"}</strong>
            <small>
              {storm ? "Emergency simulation" : "All systems operational"}
            </small>
          </div>
        </div>
      </aside>

      <main className="main-area" id="overview">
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

        <section className="hero-panel">
          <div>
            <span className="hero-label">GRID OPERATING ENVIRONMENT</span>
            <h2>
              {storm
                ? "Severe Weather Simulation"
                : "Your Grid. Under Control."}
            </h2>
            <p>
              {storm
                ? "Solar generation has dropped. Battery systems are responding."
                : "Monitor energy movement, device health and battery intelligence."}
            </p>
          </div>

          <button
            className={`storm-button ${storm ? "active-storm" : ""}`}
            onClick={() => setStorm(!storm)}
          >
            {storm ? "↻ Restore Normal Grid" : "⚡ Activate Storm"}
          </button>
        </section>

        <section className="metrics-grid">
          <div className="metric">
            <span>CONNECTED NODES</span>
            <strong>1,000</strong>
            <small>Across the microgrid</small>
          </div>

          <div className="metric">
            <span>SOLAR GENERATION</span>
            <strong className={storm ? "warning-value" : "green-value"}>
              {storm ? "12.6" : "48.0"} <small>kW</small>
            </strong>
            <small>
              {storm ? "↓ 73.7% · Simulated drop" : "☀ Normal generation"}
            </small>
          </div>

          <div className="metric">
            <span>BATTERY CAPACITY</span>
            <strong className="cyan-value">{storm ? "61" : "78"}%</strong>
            <small>{storm ? "Emergency discharge" : "Storage available"}</small>
          </div>

          <div className="metric">
            <span>FAULTY NODES</span>
            <strong className="red-value">{storm ? "2" : "0"}</strong>
            <small>
              {storm ? "Requires attention" : "No active simulated faults"}
            </small>
          </div>
        </section>

        <section className="main-grid">
          <div className="panel network-panel" id="network">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">LIVE DIGITAL TWIN</span>
                <h2>Microgrid Power Network</h2>
              </div>
              <span className="live-badge">
                <span className="pulse-dot"></span> LIVE
              </span>
            </div>

            <div className="network-stage">
              <div className="network-grid"></div>

              <svg
                className="power-lines"
                viewBox="0 0 700 390"
                preserveAspectRatio="none"
              >
                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <path
                  className="connection"
                  d="M350 190 L120 75 M350 190 L580 75 M350 190 L120 315 M350 190 L580 315 M350 190 L350 55"
                />

                <path
                  className="energy-line"
                  d="M350 190 L120 75 M350 190 L580 75 M350 190 L120 315 M350 190 L580 315 M350 190 L350 55"
                />

                <circle r="5" fill="#46e5b3" filter="url(#glow)">
                  <animateMotion
                    dur="3s"
                    repeatCount="indefinite"
                    path="M350 190 L120 75"
                  />
                </circle>

                <circle r="5" fill="#38d5eb" filter="url(#glow)">
                  <animateMotion
                    dur="3.5s"
                    repeatCount="indefinite"
                    path="M350 190 L580 75"
                  />
                </circle>

                <circle r="5" fill="#46e5b3" filter="url(#glow)">
                  <animateMotion
                    dur="4s"
                    repeatCount="indefinite"
                    path="M350 190 L120 315"
                  />
                </circle>

                <circle r="5" fill="#38d5eb" filter="url(#glow)">
                  <animateMotion
                    dur="3.2s"
                    repeatCount="indefinite"
                    path="M350 190 L580 315"
                  />
                </circle>
              </svg>

              <div
                className={`grid-node core-node ${
                  selectedNode === "GRID CORE" ? "node-selected" : ""
                }`}
                onClick={() => setSelectedNode("GRID CORE")}
              >
                <div className="node-symbol">ϟ</div>
                <strong>GRID CORE</strong>
                <small>VIRTUAL ENGINE</small>
                <span className="node-status">● ACTIVE</span>
              </div>

              <div
                className={`grid-node solar-node node-north ${
                  storm ? "fault-node" : ""
                } ${selectedNode === "SOLAR NORTH" ? "node-selected" : ""}`}
                onClick={() => setSelectedNode("SOLAR NORTH")}
              >
                <div className="node-symbol">☀</div>
                <strong>SOLAR NORTH</strong>
                <small>{storm ? "LOW OUTPUT" : "48% LOAD"}</small>
              </div>

              <div
                className={`grid-node battery-node node-east ${
                  selectedNode === "BATTERY EAST" ? "node-selected" : ""
                }`}
                onClick={() => setSelectedNode("BATTERY EAST")}
              >
                <div className="node-symbol">▣</div>
                <strong>BATTERY EAST</strong>
                <small>DISCHARGING</small>
              </div>

              <div
                className={`grid-node solar-node node-west ${
                  storm ? "fault-node" : ""
                } ${selectedNode === "SOLAR WEST" ? "node-selected" : ""}`}
                onClick={() => setSelectedNode("SOLAR WEST")}
              >
                <div className="node-symbol">☀</div>
                <strong>SOLAR WEST</strong>
                <small>{storm ? "LOW OUTPUT" : "72% LOAD"}</small>
              </div>

              <div
                className={`grid-node battery-node node-south ${
                  selectedNode === "BATTERY SOUTH" ? "node-selected" : ""
                }`}
                onClick={() => setSelectedNode("BATTERY SOUTH")}
              >
                <div className="node-symbol">▣</div>
                <strong>BATTERY SOUTH</strong>
                <small>{storm ? "DISCHARGING" : "STANDBY"}</small>
              </div>

              <div className="grid-node solar-node node-top">
                <div className="node-symbol">☀</div>
                <strong>SOLAR FIELD</strong>
                <small>{storm ? "WEAK SIGNAL" : "GENERATING"}</small>
              </div>
            </div>

            <div className="network-legend">
              <span><i className="legend-green"></i> Solar generation</span>
              <span><i className="legend-cyan"></i> Battery flow</span>
              <span><i className="legend-red"></i> Fault</span>
            </div>
          </div>

          <div className="panel battery-panel" id="batteries">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">ENERGY STORAGE</span>
                <h2>Battery Intelligence</h2>
              </div>
              <span className="battery-icon">▣</span>
            </div>

            <div className="battery-visual">
              <div className="battery-level">
                <div
                  className={`battery-charge ${
                    storm ? "storm-charge" : ""
                  }`}
                ></div>
              </div>
            </div>

            <div className="battery-number">
              {storm ? "61" : "78"}<span>%</span>
            </div>

            <p className="muted-text">Average state of charge</p>

            <div className="battery-details">
              <div>
                <span>Charging</span>
                <strong className="green-value">{storm ? "0" : "420"}</strong>
              </div>
              <div>
                <span>Discharging</span>
                <strong className="cyan-value">{storm ? "700" : "280"}</strong>
              </div>
              <div>
                <span>Idle</span>
                <strong>{storm ? "300" : "275"}</strong>
              </div>
              <div>
                <span>Fault</span>
                <strong className="red-value">0</strong>
              </div>
            </div>
          </div>
        </section>

        {selectedDetails && (
          <section className="panel device-details-panel">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">SELECTED DEVICE / TELEMETRY</span>
                <h2>{selectedNode}</h2>
              </div>
              <button className="close-details" onClick={closeDetails}>
                ✕ Close
              </button>
            </div>

            <p className="details-description">
              {selectedDetails.description}
            </p>

            <div className="details-grid">
              <div className="detail-item">
                <span>DEVICE ID</span>
                <strong>{selectedDetails.id}</strong>
              </div>

              <div className="detail-item">
                <span>DEVICE TYPE</span>
                <strong>{selectedDetails.type}</strong>
              </div>

              <div className="detail-item">
                <span>VOLTAGE</span>
                <strong>{selectedDetails.voltage}</strong>
              </div>

              <div className="detail-item">
                <span>CURRENT</span>
                <strong>{selectedDetails.current}</strong>
              </div>

              <div className="detail-item">
                <span>POWER OUTPUT</span>
                <strong>{selectedDetails.power}</strong>
              </div>

              <div className="detail-item">
                <span>CURRENT STATUS</span>
                <strong
                  className={
                    selectedDetails.status === "Fault"
                      ? "red-value"
                      : "green-value"
                  }
                >
                  {selectedDetails.status}
                </strong>
              </div>
            </div>
          </section>
        )}

        <section className="panel devices-panel" id="devices">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">IOT TELEMETRY</span>
              <h2>Device Intelligence</h2>
            </div>
            <span className="live-badge">SAMPLE DATA</span>
          </div>

          <div className="device-controls">
            <input
              type="text"
              placeholder="Search device ID or name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="device-search"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="device-filter"
            >
              <option value="All">All Status</option>
              <option value="Charging">Charging</option>
              <option value="Discharging">Discharging</option>
              <option value="Idle">Idle</option>
              <option value="Fault">Fault</option>
            </select>
          </div>

          <div className="device-table">
            <div className="device-row table-heading">
              <span>DEVICE ID</span>
              <span>DEVICE NAME</span>
              <span>POWER</span>
              <span>STATE</span>
            </div>

            {filteredDevices.length > 0 ? (
              filteredDevices.map((device) => (
                <div
                  className="device-row clickable-device"
                  key={device.id}
                  onClick={() => selectDevice(device.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectDevice(device.id);
                    }
                  }}
                >
                  <strong>{device.id}</strong>
                  <span>{device.name}</span>
                  <span>{device.power}</span>
                  <span className={`state-pill ${device.state.toLowerCase()}`}>
                    {device.state}
                  </span>
                </div>
              ))
            ) : (
              <div className="no-devices">
                No devices found. Try another search or status.
              </div>
            )}
          </div>

          <p className="table-hint">
            Select any device row to view its telemetry details.
          </p>
        </section>

        <section className="panel event-panel" id="events">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">SYSTEM INTELLIGENCE</span>
              <h2>Event Timeline</h2>
            </div>
            <span className="live-badge">SIMULATION</span>
          </div>

          <div className="timeline">
            <div className="timeline-event">
              <span className="timeline-dot green-dot"></span>
              <div>
                <strong>Grid monitoring initialized</strong>
                <small>System startup</small>
              </div>
              <time>09:40:12</time>
            </div>

            <div className="timeline-event">
              <span className="timeline-dot cyan-dot"></span>
              <div>
                <strong>Battery telemetry received</strong>
                <small>Battery state update</small>
              </div>
              <time>09:41:05</time>
            </div>

            {storm && (
              <>
                <div className="timeline-event">
                  <span className="timeline-dot warning-dot"></span>
                  <div>
                    <strong>Storm event activated</strong>
                    <small>Solar generation reduced</small>
                  </div>
                  <time>NOW</time>
                </div>

                <div className="timeline-event">
                  <span className="timeline-dot red-dot"></span>
                  <div>
                    <strong>Solar node faults simulated</strong>
                    <small>Battery backup response initiated</small>
                  </div>
                  <time>NOW</time>
                </div>
              </>
            )}
          </div>
        </section>

        <footer>
          GRIDWEAVER · DIGITAL TWIN MICROGRID ENGINE
          <span>FRONTEND SIMULATION · NOT LIVE TELEMETRY</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
