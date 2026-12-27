
import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";

import Overview from "./pages/Overview.jsx";
import GridNetwork from "./pages/GridNetwork.jsx";
import BatterySystems from "./pages/BatterySystems.jsx";
import IoTDevices from "./pages/IOTDevices.jsx";
import EventsAlerts from "./pages/EventsAlerts.jsx";
import EnergyAnalytics from "./pages/EnergyAnalytics.jsx";

import {
  initialDevices,
  nodeDetails,
  deviceNodeNames,
} from "./data/devices.js";

import { getDevices } from "./services/deviceService.js";

function App() {
  const [storm, setStorm] = useState(false);
  const [selectedNode, setSelectedNode] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Backend device data
  const [backendDevices, setBackendDevices] = useState([]);

  // Fetch devices from Spring Boot
  useEffect(() => {
    getDevices()
      .then((data) => {
        const formattedDevices = data.map((device) => ({
          id: device.deviceId,
          name: device.name,
          state: device.status,
          power: `${device.powerOutput} kW`,
          type: device.type,
          connectionStatus: device.connectionStatus,
        }));

        setBackendDevices(formattedDevices);
      })
      .catch((error) => {
        console.error("Unable to load backend devices:", error);
      });
  }, []);

  // Use backend data when available.
  // Otherwise, use existing frontend sample data.
  const baseDevices =
    backendDevices.length > 0 ? backendDevices : initialDevices;

  // Storm simulation
  const devices = storm
    ? [
        { ...baseDevices[0], state: "Fault", power: "3.2 kW" },
        { ...baseDevices[1], state: "Discharging", power: "18.6 kW" },
        { ...baseDevices[2], state: "Fault", power: "2.1 kW" },
        { ...baseDevices[3], state: "Discharging", power: "9.4 kW" },
      ]
    : baseDevices;

  // Selected device details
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

  // Search and status filtering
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

    if (nodeName) {
      setSelectedNode(nodeName);
    }
  };

  return (
    <div className={`control-center ${storm ? "storm-mode" : ""}`}>
      <Sidebar storm={storm} />

      <main className="main-area">
        <Topbar storm={storm} />

        <Routes>
          <Route
            path="/"
            element={
              <Overview
                storm={storm}
                setStorm={setStorm}
                selectedNode={selectedNode}
                setSelectedNode={setSelectedNode}
                selectedDetails={selectedDetails}
                closeDetails={closeDetails}
                filteredDevices={filteredDevices}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                selectDevice={selectDevice}
              />
            }
          />

          <Route
            path="/network"
            element={
              <GridNetwork
                storm={storm}
                selectedNode={selectedNode}
                setSelectedNode={setSelectedNode}
                selectedDetails={selectedDetails}
                closeDetails={closeDetails}
                selectDevice={selectDevice}
              />
            }
          />

          <Route
            path="/batteries"
            element={<BatterySystems storm={storm} />}
          />

          <Route
            path="/devices"
            element={
              <IoTDevices
                filteredDevices={filteredDevices}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                selectDevice={selectDevice}
                selectedNode={selectedNode}
                selectedDetails={selectedDetails}
                closeDetails={closeDetails}
              />
            }
          />

          <Route
            path="/events"
            element={<EventsAlerts storm={storm} />}
          />

          <Route
            path="/analytics"
            element={<EnergyAnalytics storm={storm} />}
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <footer>
          GRIDWEAVER · DIGITAL TWIN MICROGRID ENGINE
          <span>BACKEND API + FRONTEND SIMULATION</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
