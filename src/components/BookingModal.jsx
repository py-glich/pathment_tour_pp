import React, { useState } from 'react';

const BookingModal = ({ pkg, onClose, onConfirmBooking }) => {
  const [travelers, setTravelers] = useState(1);
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!pkg) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !date) {
      alert('Please fill in all the details.');
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      onConfirmBooking({
        packageName: pkg.title,
        travelers,
        date,
        name,
        email,
        totalPrice: pkg.price * travelers,
      });
      onClose();
    }, 1500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        {!submitted ? (
          <>
            <h2 className="modal-title">Book Tour Package</h2>
            <p className="modal-subtitle">Fill out the form below to secure your spot for {pkg.title}.</p>

            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="modal-name">Full Name</label>
                <input
                  type="text"
                  id="modal-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="modal-email">Email Address</label>
                <input
                  type="email"
                  id="modal-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john.doe@example.com"
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label htmlFor="modal-travelers">Travelers</label>
                  <input
                    type="number"
                    id="modal-travelers"
                    min="1"
                    max="10"
                    value={travelers}
                    onChange={(e) => setTravelers(parseInt(e.target.value) || 1)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="modal-date">Departure Date</label>
                  <input
                    type="date"
                    id="modal-date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="modal-summary">
                <div className="summary-row">
                  <span>Price per traveler:</span>
                  <span>${pkg.price}</span>
                </div>
                <div className="summary-row">
                  <span>Travelers:</span>
                  <span>{travelers}</span>
                </div>
                <div className="summary-row">
                  <span>Total Cost:</span>
                  <span>${pkg.price * travelers}</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Confirm Booking
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <span style={{ fontSize: '4rem', display: 'block', marginBottom: '1rem' }}>🎉</span>
            <h2 className="modal-title" style={{ marginBottom: '1rem' }}>Booking Confirmed!</h2>
            <p className="modal-subtitle" style={{ marginBottom: '1.5rem' }}>
              Thank you, {name}! Your trip to <strong>{pkg.location}</strong> has been successfully requested.
            </p>
            <p className="modal-subtitle">We have sent a confirmation email to {email}. Get ready for your adventure!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
