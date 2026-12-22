
import BatteryPanel from "../components/BatteryPanel.jsx";

function BatterySystems({ storm }) {
  const batteries = [
    {
      id: "BAT-02",
      name: "Battery Storage East",
      normalPower: "12.2 kW",
      stormPower: "18.6 kW",
      normalStatus: "Discharging",
      stormStatus: "Discharging",
      voltage: "48 V",
      current: "42 A",
      capacity: "78%",
    },
    {
      id: "BAT-04",
      name: "Battery Storage South",
      normalPower: "0.0 kW",
      stormPower: "9.4 kW",
      normalStatus: "Idle",
      stormStatus: "Discharging",
      voltage: "48 V",
      current: "0 A",
      capacity: "78%",
    },
  ];

  return (
    <section className="page-content">
      <div className="page-heading">
        <h1>Battery Systems</h1>
        <p>Monitor battery performance, energy storage and operating states.</p>
      </div>

      <BatteryPanel storm={storm} />

      <div className="battery-device-grid">
        {batteries.map((battery) => (
          <div className="battery-device-card" key={battery.id}>
            <div className="battery-card-header">
              <div>
                <h3>{battery.name}</h3>
                <small>{battery.id}</small>
              </div>

              <span className={`device-status ${
                (storm ? battery.stormStatus : battery.normalStatus).toLowerCase()
              }`}>
                {storm ? battery.stormStatus : battery.normalStatus}
              </span>
            </div>

            <div className="battery-card-metrics">
              <div>
                <small>Voltage</small>
                <strong>{battery.voltage}</strong>
              </div>

              <div>
                <small>Current</small>
                <strong>{storm && battery.id === "BAT-02" ? "42 A" : battery.current}</strong>
              </div>

              <div>
                <small>Power Output</small>
                <strong>{storm ? battery.stormPower : battery.normalPower}</strong>
              </div>

              <div>
                <small>Battery Capacity</small>
                <strong>{battery.capacity}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BatterySystems;
