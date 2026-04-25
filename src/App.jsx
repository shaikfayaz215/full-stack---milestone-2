import { useState } from 'react';
import EventDetails from './components/EventDetails';
import TicketBookingForm from './components/TicketBookingForm';
import Auth from './components/Auth';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [availableTickets, setAvailableTickets] = useState(100);
  const [bookingSummary, setBookingSummary] = useState(null);

  const eventData = {
    eventName: "Tech Symphony 2026",
    department: "Computer Science and Engineering",
    eventDate: "May 15, 2026, 10:00 AM",
    venue: "Main Auditorium, Block C",
    ticketPrice: 50,
  };

  const handleBooking = (bookingData) => {
    setAvailableTickets(prev => prev - bookingData.numberOfTickets);
    setBookingSummary({
      ...bookingData,
      eventName: eventData.eventName,
      totalAmount: bookingData.numberOfTickets * eventData.ticketPrice
    });
  };

  const handleReset = () => {
    setBookingSummary(null);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setBookingSummary(null);
  };

  return (
    <div className="app-container">
      <div className="background-decorations">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <header className="app-header">
        <div className="header-top">
          <div className="logo">
            <div className="logo-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
            </div>
            <h1>Event<span className="text-highlight">Hub</span></h1>
          </div>
          {currentUser && (
            <div className="user-profile">
              <span className="welcome-text">Welcome, <strong>{currentUser}</strong></span>
              <button className="logout-btn" onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
        <p>Internal Department Event Booking Portal</p>
      </header>

      <main className="main-content">
        {!currentUser ? (
          <Auth onLogin={(username) => setCurrentUser(username)} />
        ) : (
          <div className="content-wrapper">
            <div className="left-panel">
              <EventDetails
                eventData={eventData}
                availableTickets={availableTickets}
              />
            </div>
            <div className="right-panel">
              {!bookingSummary ? (
                <TicketBookingForm
                  availableTickets={availableTickets}
                  onBook={handleBooking}
                />
              ) : (
                <div className="booking-summary-card">
                  <div className="success-header">
                    <div className="success-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                    <h3>Booking Confirmed!</h3>
                    <p>Your tickets have been successfully reserved.</p>
                  </div>

                  <div className="summary-details">
                    <div className="summary-item">
                      <span className="summary-label">Attendee Name</span>
                      <span className="summary-value">{bookingSummary.name}</span>
                    </div>
                    <div className="summary-item">
                      <span className="summary-label">Event</span>
                      <span className="summary-value">{bookingSummary.eventName}</span>
                    </div>
                    <div className="summary-item">
                      <span className="summary-label">Department</span>
                      <span className="summary-value">{bookingSummary.department}</span>
                    </div>
                    <div className="summary-item highlight">
                      <span className="summary-label">Tickets</span>
                      <span className="summary-value badge">{bookingSummary.numberOfTickets}</span>
                    </div>
                    <div className="summary-total">
                      <span className="summary-label">Total Amount Paid</span>
                      <span className="summary-value amount">${bookingSummary.totalAmount}</span>
                    </div>
                  </div>
                  <button className="reset-btn" onClick={handleReset}>Book More Tickets</button>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App;
