
function DeviceIntelligence({
  filteredDevices,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  selectDevice,
}) {
  return (
    <section className="panel devices-panel" id="devices">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">IOT TELEMETRY</span>
          <h2>Device Intelligence</h2>
        </div>
        <span className="live-badge">SAMPLE DATA</span>
      </div>

      <div className="device-controls">
        <input
          type="text"
          placeholder="Search device ID or name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="device-search"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="device-filter"
        >
          <option value="All">All Status</option>
          <option value="Charging">Charging</option>
          <option value="Discharging">Discharging</option>
          <option value="Idle">Idle</option>
          <option value="Fault">Fault</option>
        </select>
      </div>

      <div className="device-table">
        <div className="device-row table-heading">
          <span>DEVICE ID</span>
          <span>DEVICE NAME</span>
          <span>POWER</span>
          <span>STATE</span>
        </div>

        {filteredDevices.length > 0 ? (
          filteredDevices.map((device) => (
            <div
              className="device-row clickable-device"
              key={device.id}
              onClick={() => selectDevice(device.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectDevice(device.id);
                }
              }}
            >
              <strong>{device.id}</strong>
              <span>{device.name}</span>
              <span>{device.power}</span>
              <span className={`state-pill ${device.state.toLowerCase()}`}>
                {device.state}
              </span>
            </div>
          ))
        ) : (
          <div className="no-devices">
            No devices found. Try another search or status.
          </div>
        )}
      </div>

      <p className="table-hint">
        Select any device row to view its telemetry details.
      </p>
    </section>
  );
}

export default DeviceIntelligence;
