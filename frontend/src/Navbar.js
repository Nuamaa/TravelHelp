// src/components/Navbar.js
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHandsHelping, FaHome, FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation(); 

  return (
    <nav className="navbar">
      <h1 className="logo">
        <FaHandsHelping /> TravelHelp
      </h1>

      {/* Links */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>
          <Link
            to="/"
            className={location.pathname === "/" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            <FaHome /> Home
          </Link>
        </li>
        <li>
          <Link
            to="/plan"
            className={location.pathname === "/plan" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Plan Your Trip
          </Link>
        </li>
        <li>
          <Link
            to="/explore"
            className={location.pathname === "/explore" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            Explore
          </Link>
        </li>
        <li>
          <Link
            to="/about"
            className={location.pathname === "/about" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            About Us
          </Link>
        </li>
      </ul>

      {/* Hamburger */}
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
};

export default Navbar;
