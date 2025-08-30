import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar.js";
import {FaArrowAltCircleRight } from "react-icons/fa";

import "./TripPlanner.css";

function TripPlanner() {
  const [modalOpen, setModalOpen] = useState(false);
  const [origin, setOrigin] = useState("");
  const [city, setCity] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!city || !startDate || !endDate) {
      alert("Please fill all fields");
      return;
    }
    setModalOpen(false);
    navigate("/city-details", { state: {origin, city, startDate, endDate } });
  };

  return (
    <>
      {/* Navbar */}
      <Navbar/>
      
      <div className="trip-planner-page">
        {/* Steps */}
        <h1>Plan Your Trip</h1>

        <section className="steps-section">
          <h2>How to Plan Your Trip</h2>

          <div className="step-card">
            <span className="step-icon"><FaArrowAltCircleRight /></span>
            <span className="step-text">
              Choose your destination city. <Link to="/explore">(Not sure where to go? Click to explore)</Link>
            </span>
          </div>

          <div className="step-card">
            <span className="step-icon"><FaArrowAltCircleRight /></span>
            <span className="step-text">Select your start and end dates for the trip.</span>
          </div>

          <div className="step-card">
            <span className="step-icon"><FaArrowAltCircleRight /></span>
            <span className="step-text">Click "Start Planning Your Trip".</span>
          </div>

          <div className="step-card">
            <span className="step-icon"><FaArrowAltCircleRight /></span>
            <span className="step-text">Fill the form to see detailed trip info including weather, news, and AI essentials.</span>
          </div>

          <button className="start-btn" onClick={() => setModalOpen(true)}>
            Start Planning Your Trip
          </button>
        </section>

        {/* Modal */}
        {modalOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h2>Enter Trip Details</h2>
              <form onSubmit={handleSubmit}>
                <label>
                  Origin City:
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="e.g Dubai"
                    required/>
                </label>
                <label>
                  Destination City:
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g Bali"
                    required
                  />
                </label>
                <label>
                  Start Date:
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                  />
                </label>
                <label>
                  End Date:
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                  />
                </label>
                <div className="modal-buttons">
                  <button type="submit">See Details</button>
                  <button type="button" onClick={() => setModalOpen(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
      <footer>
        <p>© 2025 TravelHelp. All rights reserved.</p>
      </footer>
    </>
  );
}

export default TripPlanner;
