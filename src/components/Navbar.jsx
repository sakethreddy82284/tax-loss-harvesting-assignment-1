import React from 'react';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="text-blue">Koin</span><span className="text-x"><span className="x-yellow"></span><span className="x-blue"></span>X</span><sup className="tm">™</sup>
      </div>
      <div className="hamburger">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}