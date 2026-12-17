
function BatteryPanel({ storm }) {
  return (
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
  );
}

export default BatteryPanel;
