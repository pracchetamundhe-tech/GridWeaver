
function DeviceDetails({ selectedNode, selectedDetails, closeDetails }) {
  if (!selectedDetails) {
    return null;
  }

  return (
    <section className="panel device-details-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">SELECTED DEVICE / TELEMETRY</span>
          <h2>{selectedNode}</h2>
        </div>

        <button className="close-details" onClick={closeDetails}>
          ✕ Close
        </button>
      </div>

      <p className="details-description">
        {selectedDetails.description}
      </p>

      <div className="details-grid">
        <div className="detail-item">
          <span>DEVICE ID</span>
          <strong>{selectedDetails.id}</strong>
        </div>

        <div className="detail-item">
          <span>DEVICE TYPE</span>
          <strong>{selectedDetails.type}</strong>
        </div>

        <div className="detail-item">
          <span>VOLTAGE</span>
          <strong>{selectedDetails.voltage}</strong>
        </div>

        <div className="detail-item">
          <span>CURRENT</span>
          <strong>{selectedDetails.current}</strong>
        </div>

        <div className="detail-item">
          <span>POWER OUTPUT</span>
          <strong>{selectedDetails.power}</strong>
        </div>

        <div className="detail-item">
          <span>CURRENT STATUS</span>
          <strong
            className={
              selectedDetails.status === "Fault"
                ? "red-value"
                : "green-value"
            }
          >
            {selectedDetails.status}
          </strong>
        </div>
      </div>
    </section>
  );
}

export default DeviceDetails;
