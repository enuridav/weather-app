import { iconUrl } from "../utils/format";

export default function WeatherCard({ city, now, units }) {
  if (!now) return null;
  return (
    <div className="panel">
      <h2 style={{ marginTop: 0 }}>{city}</h2>
      <div className="current">
        <img alt={now.weather[0].main} src={iconUrl(now.weather[0].icon)} width="96" height="96" />
        <div>
          <div style={{ fontSize: 40, fontWeight: 800 }}>
            {Math.round(now.main.temp)}°{units === "metric" ? "C" : "F"}
          </div>
          <div style={{ opacity: .8 }}>{now.weather[0].description}</div>
        </div>
      </div>
      <div className="meta">
        <div className="badge">💧 {now.main.humidity}%</div>
        <div className="badge">🌬 {Math.round(now.wind.speed)} {units === "metric" ? "m/s" : "mph"}</div>
        <div className="badge">Feels like {Math.round(now.main.feels_like)}°</div>
      </div>
    </div>
  );
}