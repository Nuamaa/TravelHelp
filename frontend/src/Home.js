import { Link } from "react-router-dom";
import Navbar from "./Navbar.js";
import "./Home.css";

const feedbacks = [
  { name: "Mina", text: "Amazing tool, made my trip stress-free!" },
  { name: "Fahad", text: "Loved the recommendations for food." },
  { name: "Maryam", text: "Simple, clean & useful!" },
];

const Home = () => {

  return (
    <>
    <Navbar />
    <div className="home">
      
      {/* Hero Section */}
      <section className="hero">
        <video autoPlay loop muted playsInline className="hero-video">
          <source src="/Travel1.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay">
          <h1>Discover. Plan. Explore.</h1>
          <p>
            Plan your next adventure with personalized recommendations — weather,
            attractions, food & local news, all in one place.
          </p>
          <Link to="/plan" className="cta-btn">
            Start Planning My Trip
          </Link>
        </div>
      </section>

      {/* Explore Places Section */}
      <section className="explore">
        <h2>Explore Top Destinations</h2>
        <div className="card-grid">
          {[
            { img: "/dubai.jpg", title: "Dubai" },
            { img: "/bali.jpg", title: "Bali" },
            { img: "/norway.jpg", title: "Norway" },
            { img: "/paris.jpg", title: "Paris" },
            { img: "/japan.jpg", title: "Japan" },
          ].map((place, idx) => (
            <Link to="/explore" key={idx} className="card">
              <img src={place.img} alt={place.title} />
              <div className="card-overlay">
                <h3>{place.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>


      {/* Feedback Carousel */}
      <section className="feedback">
        <h2>What Our Travelers Say</h2>
        <div className="feedback-carousel">
          {feedbacks.map((f, index) => (
            <div className="feedback-card" key={index}>
              <p>"{f.text}"</p>
              <span>- {f.name}</span>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <p>© 2025 TravelHelp. All rights reserved.</p>
      </footer>
    </div>
    </>
  );
};

export default Home;
