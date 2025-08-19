export default function SearchBar({
  query, onChange, onSubmit, onUseGeo, onToggleUnits, units, onSave,
}) {
  return (
    <form onSubmit={onSubmit} className="inputRow">
      <input
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search city…"
      />
      <button className="btn" type="submit">Search</button>
      <button className="btn" type="button" onClick={onSave}>★ Save</button>
      <span className="badge" style={{ cursor: "pointer" }} onClick={onToggleUnits}>
        {units === "metric" ? "°C → °F" : "°F → °C"}
      </span>
      <button className="btn" type="button" title="Use my location" onClick={onUseGeo}>📍</button>
    </form>
  );
}