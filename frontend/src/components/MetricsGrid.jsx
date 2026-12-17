
function MetricsGrid({ storm }) {
  return (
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
        <small>
          {storm ? "Emergency discharge" : "Storage available"}
        </small>
      </div>

      <div className="metric">
        <span>FAULTY NODES</span>
        <strong className="red-value">{storm ? "2" : "0"}</strong>
        <small>
          {storm ? "Requires attention" : "No active simulated faults"}
        </small>
      </div>
    </section>
  );
}

export default MetricsGrid;
