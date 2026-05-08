import { Link } from 'react-router-dom';
import { EVENTS } from '../data/posts.js';
import Countdown from '../components/ui/Countdown.jsx';

export default function EventsPage() {
  return (
    <>
      <div className="hwg-page-header">
        <div className="hwg-container">
          <h1>Active Events</h1>
          <p>Hero Wars Calendar — live event countdowns and schedules</p>
        </div>
      </div>
      <div className="hwg-section">
        <div className="hwg-container">
          <div className="hwg-events-list">
            {EVENTS.map(ev=>(
              <Link key={ev.id} to={`/events/${ev.slug}`} className="hwg-event-card">
                <div className="event-card__image"><div className="event-card__image-placeholder">🗓</div></div>
                <div className="event-card__body">
                  {ev.type&&<div className="event-card__type">{ev.type}</div>}
                  <div className="event-card__title">{ev.title}</div>
                  {ev.endDate&&<Countdown endDate={ev.endDate} label="Ends in:" />}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
