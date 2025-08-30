import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TripPlanner from "./TripPlanner";
import Home from "./Home";
import CityDetails from "./CityDetails";
import About from "./About";
import Explore from "./Explore";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />   landing page
        <Route path="/about" element={<About />} />   landing page
        <Route path="/plan" element={<TripPlanner />} /> {/* trip form */}
        <Route path="/city-details" element={<CityDetails />} />
        <Route path="/explore" element={<Explore />} />
        {/* <Route path="/results" element={<Results />} /> results page */}
      </Routes>
    </Router>
  );
}
export default App
