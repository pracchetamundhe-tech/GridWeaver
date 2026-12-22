
import EventTimeline from "../components/EventTimeline.jsx";

function EventsAlerts({ storm }) {
  return (
    <section className="page-content">
      <div className="page-heading">
        <h1>Events & Alerts</h1>
        <p>
          Monitor microgrid events, system notifications and emergency alerts.
        </p>
      </div>

      <EventTimeline storm={storm} />
    </section>
  );
}

export default EventsAlerts;
