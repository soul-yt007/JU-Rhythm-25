// components/Events.js

import EventCard from "./EventCard";


export default function Events({ rzp,events }) {
  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-8 mt-32">
      <div className="space-y-20">
        {events.map((event, index) => (
          <div key={index}>
            <EventCard
            rzp={rzp}
            key={event._id}
            event={event}
            isReversed={index % 2 === 1}
          />
          </div>
        ))}
      </div>
    </div>
  );
}
