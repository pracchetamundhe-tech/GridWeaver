
import DeviceIntelligence from "../components/DeviceIntelligence.jsx";
import DeviceDetails from "../components/DeviceDetails.jsx";

function IoTDevices({
  filteredDevices,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  selectDevice,
  selectedNode,
  selectedDetails,
  closeDetails,
}) {
  return (
    <section className="page-content">
      <div className="page-heading">
        <h1>IoT Device Management</h1>
        <p>Monitor connected solar nodes and battery devices.</p>
      </div>

      <DeviceIntelligence
        filteredDevices={filteredDevices}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        selectDevice={selectDevice}
      />

      <DeviceDetails
        selectedNode={selectedNode}
        selectedDetails={selectedDetails}
        closeDetails={closeDetails}
      />
    </section>
  );
}

export default IoTDevices;
