import React from 'react';
import './EventDetails.css';

const EventDetails = ({ eventData, availableTickets }) => {
  return (
    <div className="event-details-card">
      <div className="card-header">
        <span className="badge">Upcoming Event</span>
        <h2>{eventData.eventName}</h2>
      </div>
      
      <div className="card-body">
        <div className="detail-row">
          <div className="icon-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
          </div>
          <div className="detail-content">
            <label>Department</label>
            <p>{eventData.department}</p>
          </div>
        </div>

        <div className="detail-row">
          <div className="icon-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
          </div>
          <div className="detail-content">
            <label>Date and Time</label>
            <p>{eventData.eventDate}</p>
          </div>
        </div>

        <div className="detail-row">
          <div className="icon-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>
          <div className="detail-content">
            <label>Venue</label>
            <p>{eventData.venue}</p>
          </div>
        </div>

        <div className="detail-row highlight-row">
          <div className="icon-wrapper highlight">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg>
          </div>
          <div className="detail-content">
            <label>Ticket Price</label>
            <p className="price">${eventData.ticketPrice}</p>
          </div>
        </div>
      </div>

      <div className="card-footer">
        <div className={`availability-banner ${availableTickets === 0 ? 'sold-out' : availableTickets < 10 ? 'low-stock' : ''}`}>
          <div className="pulse-indicator"></div>
          <span>{availableTickets} Tickets Available</span>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
