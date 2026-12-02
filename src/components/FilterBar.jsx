export default function FilterBar({ categories, active, onChange }) {
  return (
    <div className="filters">
      {categories.map((cat) => (
        <button
          key={cat}
          className={cat === active ? 'chip active' : 'chip'}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}