
import NetworkPanel from "../components/NetworkPanel.jsx";
import MicrogridMap from "../components/MicrogridMap.jsx";
import DeviceDetails from "../components/DeviceDetails.jsx";

function GridNetwork({
  storm,
  selectedNode,
  setSelectedNode,
  selectedDetails,
  closeDetails,
  selectDevice,
}) {
  return (
    <section className="page-content">
      <div className="page-heading">
        <h1>Grid Network</h1>
        <p>Monitor your microgrid network and connected energy nodes.</p>
      </div>

      <NetworkPanel
        storm={storm}
        selectedNode={selectedNode}
        setSelectedNode={setSelectedNode}
      />

      <MicrogridMap
        storm={storm}
        onSelectDevice={selectDevice}
      />

      <DeviceDetails
        selectedNode={selectedNode}
        selectedDetails={selectedDetails}
        closeDetails={closeDetails}
      />
    </section>
  );
}

export default GridNetwork;
