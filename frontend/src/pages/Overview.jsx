
import HeroPanel from "../components/HeroPanel.jsx";
import MetricsGrid from "../components/MetricsGrid.jsx";
import NetworkPanel from "../components/NetworkPanel.jsx";
import BatteryPanel from "../components/BatteryPanel.jsx";
import MicrogridMap from "../components/MicrogridMap.jsx";
import DeviceDetails from "../components/DeviceDetails.jsx";
import DeviceIntelligence from "../components/DeviceIntelligence.jsx";
import EventTimeline from "../components/EventTimeline.jsx";

function Overview({
  storm,
  setStorm,
  selectedNode,
  setSelectedNode,
  selectedDetails,
  closeDetails,
  filteredDevices,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  selectDevice,
}) {
  return (
    <>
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

      <MicrogridMap
        storm={storm}
        onSelectDevice={selectDevice}
      />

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
    </>
  );
}

export default Overview;
