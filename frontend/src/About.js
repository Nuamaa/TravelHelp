
import { FaCheckCircle, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import "./About.css";
import Navbar from "./Navbar.js";

const About = () => {
  return (
    <>
    <Navbar/>
    <div className="about-main">
      {/* Hero */}
      <h1>About Us</h1>
      <p className="mission">Making travel planning easier, smarter, and more enjoyable.</p>
      <p className="desc">
        Welcome to TravelHelp destinations, check weather, explore attractions,
        find local food, and stay updated with the latest news from your dream destination. 
        Travel planning has never been this easy!
      </p>

      {/* Why Choose Us */}
      <div className="why-us">
        <h2>Why Choose Us?</h2>
        <ul>
          <li><FaCheckCircle className="icon" /> Personalized trip planning</li>
          <li><FaCheckCircle className="icon" /> Up-to-date local news & weather</li>
          <li><FaCheckCircle className="icon" /> Handpicked attractions & hotels</li>
          <li><FaCheckCircle className="icon" /> AI-powered travel essentials</li>
        </ul>
      </div>

      {/* Contact Card */}
      <div className="contact-card">
        <h2>Contact Us</h2>
        <div className="contact-item">
          <FaEnvelope /> <a href="mailto:support@traveladvisor.com">support@travelhelp.com</a>
        </div>
        <div className="contact-item">
          <FaPhone /> <span>+91 98xxx 4xxxx</span>
        </div>
        <div className="contact-item">
          <FaMapMarkerAlt /> <span>Ahmedabad, India</span>
        </div>
      </div>

      {/* CTA */}
      <div className="cta">
        <h2>Start your journey today — plan your next adventure with TravelAdvisor!</h2>
      </div>
    </div>
    <footer>
        <p>© 2025 TravelHelp. All rights reserved.</p>
    </footer>
    </>
  );
};

export default About;
