import React from 'react';
import './Reservation.css';

const Reservation = () => {
  return (
    <section className="reservation" id="reservation">
      <h2>Book a Table</h2>
      <form className="reservation-form">
        <input type="text" placeholder="Your Name" required />
        <input type="tel" placeholder="Phone Number" required />
        <input type="datetime-local" required />
        <button type="submit">Reserve</button>
      </form>
    </section>
  );
};

export default Reservation;
