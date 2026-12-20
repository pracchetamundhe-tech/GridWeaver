
import { useState } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import HeroPanel from "./components/HeroPanel.jsx";
import MetricsGrid from "./components/MetricsGrid.jsx";
import NetworkPanel from "./components/NetworkPanel.jsx";
import BatteryPanel from "./components/BatteryPanel.jsx";
import DeviceDetails from "./components/DeviceDetails.jsx";
import DeviceIntelligence from "./components/DeviceIntelligence.jsx";
import EventTimeline from "./components/EventTimeline.jsx";
import MicrogridMap from "./components/MicrogridMap.jsx";

import {
  initialDevices,
  nodeDetails,
  deviceNodeNames,
} from "./data/devices.js";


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
      <Sidebar storm={storm} />

      <main className="main-area" id="overview">
        <Topbar storm={storm} />

        <HeroPanel storm={storm} setStorm={setStorm} />

        <MetricsGrid storm={storm} />

        <section className="main-grid">
          <NetworkPanel
            storm={storm}
            selectedNode={selectedNode}
            setSelectedNode={setSelectedNode}
          />

          <BatteryPanel storm={storm} />
        </section>
        <MicrogridMap storm={storm} onSelectDevice={selectDevice}/>

        <DeviceDetails
          selectedNode={selectedNode}
          selectedDetails={selectedDetails}
          closeDetails={closeDetails}
        />
        <DeviceIntelligence
  filteredDevices={filteredDevices}
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
  statusFilter={statusFilter}
  setStatusFilter={setStatusFilter}
  selectDevice={selectDevice}
/>
        
        <EventTimeline storm={storm} />

        <footer>
          GRIDWEAVER · DIGITAL TWIN MICROGRID ENGINE
          <span>FRONTEND SIMULATION · NOT LIVE TELEMETRY</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
