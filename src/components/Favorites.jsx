export default function Favorites({ items, onSelect }) {
  if (!items?.length) return null;
  return (
    <div className="favs">
      {items.map((f) => (
        <span key={f} className="badge fav" onClick={() => onSelect(f)}>
          {f}
        </span>
      ))}
    </div>
  );
}