
function EventTimeline({ storm }) {
  return (
    <section className="panel event-panel" id="events">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">SYSTEM INTELLIGENCE</span>
          <h2>Event Timeline</h2>
        </div>
        <span className="live-badge">SIMULATION</span>
      </div>

      <div className="timeline">
        <div className="timeline-event">
          <span className="timeline-dot green-dot"></span>
          <div>
            <strong>Grid monitoring initialized</strong>
            <small>System startup</small>
          </div>
          <time>09:40:12</time>
        </div>

        <div className="timeline-event">
          <span className="timeline-dot cyan-dot"></span>
          <div>
            <strong>Battery telemetry received</strong>
            <small>Battery state update</small>
          </div>
          <time>09:41:05</time>
        </div>

        {storm && (
          <>
            <div className="timeline-event">
              <span className="timeline-dot warning-dot"></span>
              <div>
                <strong>Storm event activated</strong>
                <small>Solar generation reduced</small>
              </div>
              <time>NOW</time>
            </div>

            <div className="timeline-event">
              <span className="timeline-dot red-dot"></span>
              <div>
                <strong>Solar node faults simulated</strong>
                <small>Battery backup response initiated</small>
              </div>
              <time>NOW</time>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default EventTimeline;
