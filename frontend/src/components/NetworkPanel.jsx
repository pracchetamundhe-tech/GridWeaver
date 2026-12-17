
function NetworkPanel({ storm, selectedNode, setSelectedNode }) {
  return (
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
            <animateMotion dur="3s" repeatCount="indefinite" path="M350 190 L120 75" />
          </circle>

          <circle r="5" fill="#38d5eb" filter="url(#glow)">
            <animateMotion dur="3.5s" repeatCount="indefinite" path="M350 190 L580 75" />
          </circle>

          <circle r="5" fill="#46e5b3" filter="url(#glow)">
            <animateMotion dur="4s" repeatCount="indefinite" path="M350 190 L120 315" />
          </circle>

          <circle r="5" fill="#38d5eb" filter="url(#glow)">
            <animateMotion dur="3.2s" repeatCount="indefinite" path="M350 190 L580 315" />
          </circle>
        </svg>

        <div
          className={`grid-node core-node ${selectedNode === "GRID CORE" ? "node-selected" : ""}`}
          onClick={() => setSelectedNode("GRID CORE")}
        >
          <div className="node-symbol">ϟ</div>
          <strong>GRID CORE</strong>
          <small>VIRTUAL ENGINE</small>
          <span className="node-status">● ACTIVE</span>
        </div>

        <div
          className={`grid-node solar-node node-north ${storm ? "fault-node" : ""} ${selectedNode === "SOLAR NORTH" ? "node-selected" : ""}`}
          onClick={() => setSelectedNode("SOLAR NORTH")}
        >
          <div className="node-symbol">☀</div>
          <strong>SOLAR NORTH</strong>
          <small>{storm ? "LOW OUTPUT" : "48% LOAD"}</small>
        </div>

        <div
          className={`grid-node battery-node node-east ${selectedNode === "BATTERY EAST" ? "node-selected" : ""}`}
          onClick={() => setSelectedNode("BATTERY EAST")}
        >
          <div className="node-symbol">▣</div>
          <strong>BATTERY EAST</strong>
          <small>DISCHARGING</small>
        </div>

        <div
          className={`grid-node solar-node node-west ${storm ? "fault-node" : ""} ${selectedNode === "SOLAR WEST" ? "node-selected" : ""}`}
          onClick={() => setSelectedNode("SOLAR WEST")}
        >
          <div className="node-symbol">☀</div>
          <strong>SOLAR WEST</strong>
          <small>{storm ? "LOW OUTPUT" : "72% LOAD"}</small>
        </div>

        <div
          className={`grid-node battery-node node-south ${selectedNode === "BATTERY SOUTH" ? "node-selected" : ""}`}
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
  );
}

export default NetworkPanel;
