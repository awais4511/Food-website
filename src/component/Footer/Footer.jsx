import React from 'react'
import '../Footer/Footer.css'

const Footer = () => {
  return (
    <footer className='footer'>
      <div className='social-icons'>
        <i className="fa-brands fa-facebook"></i>
        <i className="fa-brands fa-instagram"></i>
        <i className="fa-brands fa-twitter"></i>
        <i className="fa-brands fa-linkedin"></i>
        <i className="fa-brands fa-whatsapp"></i>
      </div>

    
      <div className='quick-links'>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/menu">Menu</a>
        <a href="/contact">Contact</a>
      </div>

      
      <div className='contact-info'>
        <p><i className="fa-solid fa-phone"></i> +92 300 1234567</p>
        <p><i className="fa-solid fa-envelope"></i> info@muffins.com</p>
        <p><i className="fa-solid fa-location-dot"></i> Hasilpur, Pakistan</p>
      </div>

      
      <p className='footer-text'>© 2025 Your Resturent Muffins Name. All rights reserved.</p>
    </footer>
  )
}

export default Footer
