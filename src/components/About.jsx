
import SectionTitle from './SectionTitle';
import { skills } from '../data/projects';

const STATS = [
  { value: '10+', label: 'عميل/مستخدم', icon: 'users' },
  { value: '20+', label: 'مشروع مكتمل', icon: 'team' },
  { value: '3+', label: 'سنوات خبرة', icon: 'calendar' },
];

function StatIcon({ type }) {
  const icons = {
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
        <path d="M8 14h3v3H8z" />
      </>
    ),
    team: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M3 20c0-4 2-6 6-6s6 2 6 6M15 15c4-1 6 1 6 5" />
      </>
    ),
    users: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2z" />
      </>
    ),
  };

  return (
    <svg
      className="stat-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[type]}
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="section about-reference">
      <SectionTitle eyebrow="عني">نبذة مختصرة</SectionTitle>

    
<div className="about-grid">

  <div className="about-text">
    <p>
      مطور واجهات ويب بخبرة في تطوير تطبيقات حديثة وسريعة
      الاستجابة باستخدام React، أركز على تجربة المستخدم
      والأداء وجودة الكود.
    </p>

    <div className="stats">
      {STATS.map((s) => (
        <div key={s.label} className="stat">
          <StatIcon type={s.icon} />
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  </div>

  <div className="skills">
    <h3 className="skills-heading">المهارات التقنية</h3>

    {skills.map((skill) => (
      <div key={skill.name} className="skill-item">
        <div className="skill-head">
          <span>{skill.name}</span>
          <span>{skill.level}%</span>
        </div>

        <div className="bar">
          <div
            className="fill"
            style={{ width: `${skill.level}%` }}
          />
        </div>
      </div>
    ))}
  </div>

</div>

    </section>
  );
}
