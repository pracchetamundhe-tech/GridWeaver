
function HeroPanel({ storm, setStorm }) {
  return (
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
  );
}

export default HeroPanel;
