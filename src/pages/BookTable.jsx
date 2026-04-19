import React from 'react'
import '../CSS/BookTable.css'

const BookTable = () => {
  return (
      <section className="book-table-section">
      <h2>Book a Table</h2>
      <p>Reserve your table online quickly and easily.</p>

      <form className="book-table-form">
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" placeholder="Your name" required />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input type="tel" id="phone" placeholder="Your phone number" required />
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input type="date" id="date" required />
        </div>

        <div className="form-group">
          <label htmlFor="time">Time</label>
          <input type="time" id="time" required />
        </div>

        <div className="form-group">
          <label htmlFor="guests">Number of Guests</label>
          <input type="number" id="guests" min="1" max="20" placeholder="e.g. 2" required />
        </div>

        <div className="form-group">
          <label htmlFor="requests">Special Requests (optional)</label>
          <textarea id="requests" rows="4" placeholder="Any special requests?"></textarea>
        </div>

        <button type="submit">Book Now</button>
      </form>
    </section>
  )
}

export default BookTable