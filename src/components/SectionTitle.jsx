
export default function SectionTitle({ eyebrow, children }) {
  return (
    <div className="section-title">
      <span className="eyebrow">
        <svg viewBox="0 0 24 24" width="18" height="18"
          fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </svg>
        {eyebrow}
      </span>
      <h2>{children}</h2>
    </div>
  );
}
