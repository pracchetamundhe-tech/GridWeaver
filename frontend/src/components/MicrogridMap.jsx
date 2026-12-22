
import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const markerColors = {
  Charging: "#16c784",
  Discharging: "#f5a623",
  Idle: "#94a3b8",
  Fault: "#ef4444",
};

function createIcon(state) {
  const color = markerColors[state];

  return L.divIcon({
    className: "custom-map-marker",
    html: `<div style="
      background:${color};
      width:18px;
      height:18px;
      border:3px solid white;
      border-radius:50%;
      box-shadow:0 0 12px ${color};
    "></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}

function MicrogridMap({ storm, onSelectDevice }) {
  const [filter, setFilter] = useState("All");

  const devices = [
    {
      id: "SOL-01",
      name: "Solar Array North",
      position: [19.08, 73.01],
      state: storm ? "Fault" : "Charging",
    },
    {
      id: "BAT-02",
      name: "Battery Storage East",
      position: [19.075, 73.025],
      state: "Discharging",
    },
    {
      id: "SOL-03",
      name: "Solar Array West",
      position: [19.065, 73.0],
      state: storm ? "Fault" : "Charging",
    },
    {
      id: "BAT-04",
      name: "Battery Storage South",
      position: [19.055, 73.02],
      state: storm ? "Discharging" : "Idle",
    },
  ];

  const filteredDevices = devices.filter((device) => {
    if (filter === "All") return true;
    if (filter === "Solar") return device.id.startsWith("SOL");
    if (filter === "Battery") return device.id.startsWith("BAT");
    return true;
  });

  return (
    <section className="microgrid-map-panel">
      <div className="map-heading">
        <h2>Geographical Microgrid Network</h2>
        <p>
          {storm
            ? "Storm simulation active · Device faults detected"
            : "Normal grid operation · All devices monitored"}
        </p>
      </div>

      <div className="map-legend">
        <span>
          <i className="legend-dot charging"></i>
          Charging
        </span>

        <span>
          <i className="legend-dot discharging"></i>
          Discharging
        </span>

        <span>
          <i className="legend-dot idle"></i>
          Idle
        </span>

        <span>
          <i className="legend-dot fault"></i>
          Fault
        </span>
      </div>

      <div className="map-filters">
        {["All", "Solar", "Battery"].map((item) => (
          <button
            key={item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <MapContainer
        center={[19.07, 73.015]}
        zoom={14}
        scrollWheelZoom={true}
        className="microgrid-map"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {filteredDevices.map((device) => (
          <Marker
             key={device.id}
            position={device.position}
            icon={createIcon(device.state)}
            eventHandlers={{
                click: () => onSelectDevice(device.id),
            }}
          >
            <Popup>
              <strong>{device.name}</strong>
              <br />
              Device ID: {device.id}
              <br />
              Status: {device.state}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </section>
  );
}

export default MicrogridMap;
