// src/CityDetails.js
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar.js";
import ReactMarkdown from "react-markdown";
import "./CityDetails.css";

function CityDetails() {
  const location = useLocation();
  const { origin, city, startDate, endDate } = location.state || {};

  const [coords, setCoords] = useState(null);
  const [weather, setWeather] = useState([]);
  const [news, setNews] = useState([]);
  const [places, setPlaces] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [video, setVideo] = useState(null);
  const [aiEssentials, setAiEssentials] = useState(null);
  const [loadingEssentials, setLoadingEssentials] = useState(false);

  useEffect(() => {
    if (!city || !startDate || !endDate) return;

    fetch(`http://localhost:5000/api/geocode?city=${city}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data[0]) return;
        const { lat, lon } = data[0];
        setCoords({ lat, lon });

        fetch(
          `http://localhost:5000/api/weather?lat=${lat}&lon=${lon}&start=${startDate}&end=${endDate}`
        )
          .then((res) => res.json())
          .then((wData) => {
            if (!wData.daily) return;
            const days = wData.daily.time.map((date, i) => ({
              date,
              tempMax: wData.daily.temperature_2m_max[i],
              tempMin: wData.daily.temperature_2m_min[i],
              precipitation: wData.daily.precipitation_sum[i],
            }));
            setWeather(days);
          });

        fetch(
          `http://localhost:5000/api/places?lat=${lat}&lon=${lon}&type=tourism`
        )
          .then((res) => res.json())
          .then(setPlaces);

        fetch(
          `http://localhost:5000/api/places?lat=${lat}&lon=${lon}&type=accommodation.hotel`
        )
          .then((res) => res.json())
          .then(setHotels);

        fetch(`http://localhost:5000/api/video?query=${city}`)
          .then((res) => res.json())
          .then((data) => setVideo(data));

        fetch(`http://localhost:5000/api/news/${city}`)
          .then((res) => res.json())
          .then((data) => setNews(data.slice(0, 5)));
      })
      .catch((err) => console.error(err));
  }, [city, startDate, endDate]);

  const generateAIEssentials = () => {
    setLoadingEssentials(true);
    fetch("http://localhost:5000/generate-essentials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ city, startDate, endDate }),
    })
      .then((res) => res.json())
      .then((data) => {
        let cleaned = data.essentials.replace(/✨/g, "");
        setAiEssentials(cleaned);
      })
      .finally(() => setLoadingEssentials(false));
  };

  if (!city) return <p>Please select a city to see details.</p>;

  return (
    <div>
      <Navbar />

      <div className="city-details">
        {/* Video */}
        {video ? (
          <div className="video-hero">
            {video.type === "youtube" ? (
              <iframe
                src={`${video.url}?autoplay=1&mute=1`}
                title={`Travel video for ${city}`}
                frameBorder="0"
                allow="autoplay; fullscreen"
                allowFullScreen
              ></iframe>
            ) : (
              <video autoPlay muted loop playsInline poster={video.thumbnail}>
                <source src={video.url} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )}

            <div className="video-overlay">
              <h1>{city}</h1>
              <p>
                Trip from <strong>{origin}</strong> • {startDate} → {endDate}
              </p>
            </div>
          </div>
        ) : (
          <p>No video available.</p>
        )}

        {/* Weather */}
        <section>
          <h2>Weather Forecast</h2>
          <div className="weather-cards">
            {weather.map((day, i) => (
              <div className="weather-card" key={i}>
                <h3>{day.date}</h3>
                <p>☀️ Max: {day.tempMax}°C</p>
                <p>🌙 Min: {day.tempMin}°C</p>
                <p>🌧️ Rain: {day.precipitation} mm</p>
              </div>
            ))}
          </div>
        </section>

        {/* Hotels */}
        <section>
          <h2>Top Hotels</h2>
          {hotels.length > 0 ? (
            <ul className="simple-list">
              {hotels.map((h, i) => {
                const name = h.properties.name || "Unnamed Hotel";
                const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(
                  name + " " + city
                )} hotel`;
                return (
                  <li key={i}>
                    <a
                      href={searchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {name}
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p>No hotels found.</p>
          )}
        </section>

        {/* News */}
        <section>
          <h2>Local News</h2>
          <div className="news-grid">
            {news.map((item, i) => (
              <div key={i} className="news-card">
                {item.urlToImage && (
                  <img src={item.urlToImage} alt={item.title} />
                )}
                <div className="news-content">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.title}
                  </a>
                  <p>{item.source?.name}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Essentials */}
        <section>
          <h2>Travel Essentials (AI)</h2>
          <p className="desc">
            <b>
              Get a travel list for your trip in just one click with this AI
              feature.✨
            </b>
          </p>
          {aiEssentials ? (
            <div className="essentials-markdown">
              <ReactMarkdown>{aiEssentials}</ReactMarkdown>
            </div>
          ) : (
            <button
              className="aibtn"
              onClick={generateAIEssentials}
              disabled={loadingEssentials}
            >
              {loadingEssentials ? "Generating..." : "Generate AI Essentials"}
            </button>
          )}
        </section>
      </div>
      <footer>
        <p>© 2025 TravelHelp. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default CityDetails;
