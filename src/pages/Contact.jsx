import React from 'react'
import '../CSS/Contact.css'

const Contact = () => {
  return (
     <section className="contact-form-section">
      <h2>Contact Us</h2>
      <p>We’d love to hear from you! Whether you have a question, feedback, or want to book a table, feel free to reach out.</p>

      <form className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" placeholder="Your name" required />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input type="email" id="email" placeholder="Your email" required />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" rows="5" placeholder="Your message..." required></textarea>
        </div>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
};


export default Contact