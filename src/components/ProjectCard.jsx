export default function ProjectCard({ title, description, category, tags, emoji, color, isNew, link }) {
  return (
    <article className="card">
      <div className="card-thumb" data-color={color}>
        <span className="card-emoji">{emoji}</span>
        {isNew && <span className="badge">جديد</span>}
      </div>

      <div className="card-body">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <a className="card-link" href={link} target="_blank" rel="noreferrer">
          عرض التفاصيل ←
        </a>
      </div>
    </article>
  );
}