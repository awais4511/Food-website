import React from 'react'
import the_grill from '../../assets/muffinelove.png'
import './Navbar.css'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate=useNavigate();
  const handleBookTable=()=>{
    navigate('/booktable')
  }

  return (
    <>
    <nav className="navbar">
      <img src={the_grill} alt="The Grill Logo"  />

      <div className="nav-home">
        <ul>
         <li> <Link to="/" style={{textDecoration:"none"}}>Home</Link></li>
         <li> <Link to="/menu" style={{textDecoration:"none"}}>Menu</Link></li>
          <li><Link to="/about" style={{textDecoration:"none"}}>About</Link></li>
         <li> <Link to="/contact" style={{textDecoration:"none"}}>Contact</Link></li>
         <button onClick={handleBookTable}>Book Table</button>
        </ul>
      </div>
    </nav>
    
        </>
  )
}

export default Navbar
