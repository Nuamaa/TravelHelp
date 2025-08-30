import React, { useState } from "react";
import Navbar from "./Navbar.js";
import { Link } from "react-router-dom";
import {FaGlobeAsia } from "react-icons/fa";
import "./Explore.css";

const cities = [
  {
    name: "Dubai",
    image: "/dubai.jpg",
    description:
      "Dubai is a dazzling city in the United Arab Emirates, known for its futuristic skyline, luxury shopping, and vibrant nightlife. Famous landmarks include the Burj Khalifa, Palm Jumeirah, and the Dubai Mall. Visitors can enjoy desert safaris, world-class dining, and unique cultural experiences blending modern innovation with rich heritage. Dubai offers something for everyone, from adventure seekers to those looking for relaxation.",
  },
  {
    name: "Norway",
    image: "/norway.jpg",
    description:
      "Norway is a stunning Scandinavian country known for its breathtaking fjords, northern lights, and picturesque landscapes. It offers a unique blend of outdoor adventures like hiking, skiing, and fishing, along with vibrant cultural cities such as Oslo and Bergen. Travelers can experience the midnight sun, rich Viking history, and a strong emphasis on sustainability and eco-friendly travel. Norway is a paradise for nature lovers and explorers.",
  },
  {
    name: "Bali",
    image: "/bali.jpg",
    description:
      "Bali, Indonesia’s tropical gem, is famous for its beaches, rice terraces, and spiritual retreats. Known as the Island of the Gods, Bali offers a mix of culture, relaxation, and adventure. From surfing at Kuta Beach to exploring Ubud’s temples and rice fields, visitors can enjoy both natural beauty and cultural richness. Bali also has vibrant nightlife, yoga retreats, and world-class resorts, making it a dream destination.",
  },
  {
    name: "Tokyo",
    image: "/tokyo.jpg",
    description:
      "Tokyo, Japan’s capital, is a dynamic blend of tradition and cutting-edge technology. Visitors can explore historic temples, futuristic skyscrapers, themed cafes, and world-famous shopping districts like Shibuya and Shinjuku. The city offers incredible cuisine, from sushi to ramen, and is a hub for pop culture and anime lovers. Tokyo is a place where ancient customs coexist with modern innovation, making it truly unique.",
  },
  {
    name: "Paris",
    image: "/paris.jpg",
    description:
      "Paris, the capital of France, is one of the most romantic cities in the world. Known as the City of Light, it is home to iconic landmarks such as the Eiffel Tower, Louvre Museum, and Notre-Dame Cathedral. Visitors can stroll along the Seine, enjoy fine dining, and experience its rich art and fashion culture. Paris is a timeless destination for love, history, and creativity.",
  },
  {
    name: "New York",
    image: "/ny.jpg",
    description:
      "New York City, often called the city that never sleeps, is a bustling metropolis in the USA. Known for Times Square, Central Park, the Statue of Liberty, and Broadway, it offers endless cultural and entertainment options. Visitors can explore diverse neighborhoods, world-class museums, and a vibrant food scene. NYC is a hub of culture, energy, and opportunity, attracting millions of travelers every year.",
  },
  {
    name:'Jaipur',
    image:"/jaipur.jpg",
    description:"Jaipur is the capital of India’s Rajasthan state. It evokes the royal family that once ruled the region and that, in 1727, founded what is now called the Old City, or “Pink City” for its trademark building color. At the center of its stately street grid (notable in India) stands the opulent, colonnaded City Palace complex. With gardens, courtyards and museums, part of it is still a royal residence."
  },
  {
    name: "Istanbul",
    image: "/istanbul.jpg",
    description:
      "Istanbul, where East meets West, is a historic city in Turkey with a unique blend of cultures. Famous landmarks include the Hagia Sophia, Blue Mosque, and the Grand Bazaar. Visitors can enjoy a cruise on the Bosphorus, explore ancient architecture, and indulge in Turkish cuisine. With its rich history and vibrant modern life, Istanbul is a city full of charm and contrasts.",
  },
  {
    name: "Sydney",
    image: "/sydney.jpg",
    description:
      "Sydney, Australia’s iconic harbor city, is famous for the Sydney Opera House, Harbour Bridge, and stunning beaches like Bondi. It offers a lively mix of outdoor adventures, cultural festivals, and modern urban life. Visitors can enjoy coastal walks, world-class dining, and water sports. With its sunny weather and relaxed vibe, Sydney is a favorite destination for travelers worldwide.",
  },
];

const Explore = () => {
  const [expandedCity, setExpandedCity] = useState(null);
  const toggleReadMore = (index) => {
    setExpandedCity(expandedCity === index ? null : index);
  };

  return (
    <>
    <Navbar />
    <div className="explore-page">
      {/* Navbar */}
      
        <div className="explore-cards">
          <h2 className="explore-heading"><FaGlobeAsia/> Explore the World</h2>
          <div className="city-grid">
            {cities.map((city, index) => (
              <div className="city-card" key={index}>
                <img src={city.image} alt={city.name} />
                <h3>{city.name}</h3>
                <p>
                  {expandedCity === index
                    ? city.description
                    : city.description.slice(0, 120) + "..."}
                </p>
                <button
                  className="read-more-btn"
                  onClick={() => toggleReadMore(index)}
                >
                  {expandedCity === index ? "Show Less" : "Read More"}
                </button>
              </div>
              
            ))}
            
        </div>
        <Link to="/plan" className="cta-btn">
                Start Planning My Trip
        </Link>
      </div>
      <footer>
        <p>© 2025 TravelHelp. All rights reserved.</p>
      </footer>
    </div>
    </>
  );
};

export default Explore;
