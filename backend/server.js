import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const GEOAPIFY_KEY = process.env.GEOAPIFY_KEY;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const PEXELS_API_KEY = process.env.PEXELS_API_KEY;

// ---------- Helper: enrich city with country ----------
async function enrichCity(city) {
  try {
    const response = await fetch(
      `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(city)}&apiKey=${GEOAPIFY_KEY}`
    );
    const data = await response.json();
    if (!data.features || data.features.length === 0) return city;

    const props = data.features[0].properties;
    return `${props.city || city}, ${props.country}`;
  } catch {
    return city;
  }
}

// ----------- CITY VIDEO (Pexels / YouTube fallback) -----------
app.get("/api/video", async (req, res) => {
  const { query } = req.query;
  const enriched = await enrichCity(query);

  try {
    const response = await fetch(
      `https://api.pexels.com/videos/search?query=${encodeURIComponent(
        enriched + " travel"
      )}&per_page=1`,
      { headers: { Authorization: PEXELS_API_KEY } }
    );
    const data = await response.json();

    if (data.videos && data.videos.length > 0) {
      return res.json({
        type: "pexels",
        url: data.videos[0].video_files[0]?.link,
        thumbnail: data.videos[0].image,
      });
    }

    return res.json({
      type: "youtube",
      url: `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(
        enriched + " travel"
      )}`,
    });
  } catch (err) {
    console.error("Video error:", err);
    res.json({
      type: "youtube",
      url: `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(
        enriched + " travel"
      )}`,
    });
  }
});

// ----------- WEATHER -----------
app.get("/api/weather", async (req, res) => {
  const { lat, lon, start, end } = req.query;
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto&start_date=${start}&end_date=${end}`
    );
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Weather error:", error);
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

// ----------- GEOCODE (Geoapify) -----------
app.get("/api/geocode", async (req, res) => {
  const { city } = req.query;
  try {
    const response = await fetch(
      `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(city)}&apiKey=${GEOAPIFY_KEY}`
    );
    const data = await response.json();

    if (!data.features || data.features.length === 0) {
      return res.status(404).json({ error: "City not found" });
    }

    const first = data.features[0].properties;
    res.json([{ lat: first.lat, lon: first.lon, name: first.formatted }]);
  } catch (err) {
    console.error("Geoapify Geocode error:", err);
    res.status(500).json({ error: "Failed to fetch coordinates" });
  }
});

// ----------- COUNTRY INFO -----------
app.get("/api/country/:name", async (req, res) => {
  const { name } = req.params;
  try {
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${name}?fullText=true`
    );
    const data = await response.json();
    res.json(data[0]);
  } catch (err) {
    console.error("Country error:", err);
    res.status(500).json({ error: "Failed to fetch country info" });
  }
});

// ----------- Get IATA code via Geoapify -----------
async function getIataCode(city) {
  try {
    const geoRes = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${city}`,
      { headers: { "User-Agent": "TripPlanner/1.0" } }
    );
    const geoData = await geoRes.json();
    if (!geoData[0]) return null;
    const { lat, lon } = geoData[0];

    const airportRes = await fetch(
      `https://api.geoapify.com/v2/places?categories=airport&filter=circle:${lon},${lat},100000&limit=5&apiKey=${GEOAPIFY_KEY}`
    );
    const airportData = await airportRes.json();

    if (airportData.features && airportData.features.length > 0) {
      for (const f of airportData.features) {
        const props = f.properties;
        const iata =
          props.iata ||
          props.codes?.iata ||
          props.airport?.iata ||
          props.datasource?.raw?.iata ||
          null;
        if (iata) return iata;
      }
    }
    return null;
  } catch (err) {
    console.error("IATA fetch error:", err);
    return null;
  }
}

// ----------- FLIGHTS WITH AUTO IATA -----------
app.get("/api/flights", async (req, res) => {
  const { origin, destination, startDate, endDate } = req.query;
  const originCode = await getIataCode(origin);
  const destCode = await getIataCode(destination);

  if (!originCode || !destCode) {
    return res.status(400).json({ error: "Could not resolve IATA codes" });
  }

  const formatDate = (date) => {
    const d = new Date(date);
    const year = d.getFullYear().toString().slice(2);
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}${month}${day}`;
  };

  const outDate = formatDate(startDate);
  const inDate = formatDate(endDate);

  const url = `https://www.skyscanner.co.in/transport/flights/${originCode.toLowerCase()}/${destCode.toLowerCase()}/${outDate}/${inDate}/?adultsv2=1&cabinclass=economy&rtn=1`;
  res.redirect(url);
});

// ----------- PLACES (Geoapify) -----------
app.get("/api/places", async (req, res) => {
  const { lat, lon, type } = req.query;
  try {
    const response = await fetch(
      `https://api.geoapify.com/v2/places?categories=${type}&filter=circle:${lon},${lat},5000&limit=10&apiKey=${GEOAPIFY_KEY}`
    );
    const data = await response.json();
    res.json(data.features || []);
  } catch (err) {
    console.error("Places error:", err);
    res.status(500).json({ error: "Failed to fetch places" });
  }
});

// ----------- LOCAL NEWS (enriched & filtered) -----------
app.get("/api/news/:city", async (req, res) => {
  const { city } = req.params;
  const enriched = await enrichCity(city);

  try {
    const response = await fetch(
      `https://newsapi.org/v2/everything?q=${encodeURIComponent(
        enriched + " -sports -finance -stock -market"
      )}&language=en&sortBy=publishedAt&apiKey=${NEWS_API_KEY}`
    );
    const data = await response.json();

    if (data.status === "error") {
      console.error("NewsAPI error:", data.message);
      return res.status(500).json({ error: data.message });
    }

    // remove duplicates & blank images
    const filtered = (data.articles || []).filter(
      (a, i, arr) =>
        a.title &&
        a.url &&
        arr.findIndex((x) => x.title === a.title) === i
    );

    res.json(filtered);
  } catch (err) {
    console.error("News error:", err);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

// ----------- AI ESSENTIALS -----------
app.post("/generate-essentials", async (req, res) => {
  const { city, startDate, endDate } = req.body;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a travel assistant who creates trip packing lists." },
          { role: "user", content: `I'm traveling to ${city} from ${startDate} to ${endDate}. Suggest a short list of essentials.` },
        ],
      }),
    });
    const data = await response.json();
    const essentials = data.choices?.[0]?.message?.content || "No response";
    res.json({ essentials });
  } catch (err) {
    console.error("AI essentials error:", err);
    res.status(500).json({ error: "Failed to generate essentials" });
  }
});

app.get("/", (req, res) => res.send("Backend is running 🚀"));
app.listen(5000, () => console.log("✅ Backend running on port 5000"));
