import { useEffect, useMemo, useState } from "react";
import "./index.css";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastChart from "./components/ForecastChart";
import Favorites from "./components/Favorites";
import { toDaily } from "./utils/format";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export default function App() {
  const [query, setQuery] = useState("Stuttgart");
  const [city, setCity] = useState("Stuttgart");
  const [units, setUnits] = useState("metric");
  const [now, setNow] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [favs, setFavs] = useState(() => {
    try { return JSON.parse(localStorage.getItem("favs") || "[]"); } catch { return []; }
  });

  const daily = useMemo(() => toDaily(forecast), [forecast]);

  async function fetchAll(targetCity = city, u = units) {
    if (!API_KEY) { setError("Missing API key (.env: VITE_WEATHER_API_KEY)"); return; }
    try {
      setLoading(true); setError("");
      const base = "https://api.openweathermap.org/data/2.5";
      const q = encodeURIComponent(targetCity);
      const [wRes, fRes] = await Promise.all([
        fetch(`${base}/weather?q=${q}&appid=${API_KEY}&units=${u}&lang=en`),
        fetch(`${base}/forecast?q=${q}&appid=${API_KEY}&units=${u}&lang=en`),
      ]);
      const w = await wRes.json();
      const f = await fRes.json();
      if (!wRes.ok) throw new Error(w?.message || "Weather request failed");
      if (!fRes.ok) throw new Error(f?.message || "Forecast request failed");
      setNow(w); setForecast(f.list || []); setCity(w.name); setQuery(w.name);
    } catch (e) {
      setError(e.message); setNow(null); setForecast([]);
    } finally { setLoading(false); }
  }

  useEffect(() => { fetchAll("Stuttgart", units); /* eslint-disable-line */ }, []);

  const onSubmit = (e) => { e.preventDefault(); if (query.trim()) fetchAll(query.trim(), units); };
  const onToggleUnits = () => { const n = units === "metric" ? "imperial" : "metric"; setUnits(n); fetchAll(city, n); };
  const onUseGeo = () => {
    if (!navigator.geolocation) return alert("Geolocation not supported");
    navigator.geolocation.getCurrentPosition(async ({ coords:{ latitude, longitude } }) => {
      const base = "https://api.openweathermap.org/data/2.5";
      try {
        setLoading(true); setError("");
        const [wRes, fRes] = await Promise.all([
          fetch(`${base}/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=${units}&lang=en`),
          fetch(`${base}/forecast?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=${units}&lang=en`),
        ]);
        const w = await wRes.json(); const f = await fRes.json();
        if (!wRes.ok) throw new Error(w?.message || "Weather request failed");
        setNow(w); setForecast(f.list || []); setCity(w.name); setQuery(w.name);
      } catch (e) { setError(e.message); }
      finally { setLoading(false); }
    });
  };
  const onSaveFav = () => {
    if (!city) return;
    const next = Array.from(new Set([city, ...favs])).slice(0, 8);
    setFavs(next); localStorage.setItem("favs", JSON.stringify(next));
  };
  const onSelectFav = (name) => fetchAll(name, units);

  return (
    <div className="app">
      <div className="card">
        <div className="header">
          <h1 className="title">Weather App</h1>
          <div className="controls">
            <span className="badge">{units === "metric" ? "Metric (°C)" : "Imperial (°F)"}</span>
          </div>
        </div>

        <SearchBar
          query={query}
          onChange={setQuery}
          onSubmit={onSubmit}
          onUseGeo={onUseGeo}
          onToggleUnits={onToggleUnits}
          onSave={onSaveFav}
          units={units}
        />

        <Favorites items={favs} onSelect={onSelectFav} />

        {loading && <p>Loading…</p>}
        {error && <p style={{ color: "crimson" }}>{error}</p>}

        {now && (
          <div className="grid">
            <WeatherCard city={city} now={now} units={units} />
            <ForecastChart daily={daily} />
          </div>
        )}

        <p className="footer">Powered by OpenWeatherMap</p>
      </div>
    </div>
  );
}