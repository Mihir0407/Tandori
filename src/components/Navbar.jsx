import React from 'react';
import './Navbar.css';
import logo from '../assets/Tlogo.png'; // ✅ import logo

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo-container">
        <img src={logo} alt="Tandoori Flame Logo" className="logo-img" />
        {/* <h1 className="logo-text">Tandoori Flame</h1> */}
      </div>
      <ul className="nav-links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#reservation">Book Table</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
