
import MetricsGrid from "../components/MetricsGrid.jsx";

function EnergyAnalytics({ storm }) {
  return (
    <section className="page-content">
      <div className="page-heading">
        <h1>Energy Analytics</h1>
        <p>
          Analyse solar generation, battery performance and microgrid energy
          conditions.
        </p>
      </div>

      <MetricsGrid storm={storm} />

      <div className="analytics-info">
        <h2>Energy Performance Overview</h2>
        <p>
          This section displays simulated energy metrics. Live analytics
          will be connected when the backend integration is completed.
        </p>
      </div>
    </section>
  );
}

export default EnergyAnalytics;
