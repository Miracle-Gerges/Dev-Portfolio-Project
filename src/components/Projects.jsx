import { useState, useMemo } from 'react';
import SectionTitle from './SectionTitle';
import FilterBar from './FilterBar';
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

const ALL = 'الكل';
const CATEGORIES = [ALL, 'ويب', 'تطبيق', 'أخرى'];

export default function Projects() {
  const [filter, setFilter] = useState(ALL);
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const inCategory = filter === ALL || p.category === filter;
      const inSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return inCategory && inSearch;
    });
  }, [filter, query]);

  return (
    <section id="projects" className="section">
      <SectionTitle eyebrow="مشاريعي">أبرز المشاريع</SectionTitle>

      <div className="toolbar">
        <FilterBar categories={CATEGORIES} active={filter} onChange={setFilter} />
        <input
          className="search"
          placeholder="ابحثي باسم المشروع أو التقنية..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {visible.length > 0 ? (
        <div className="grid">
          {visible.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      ) : (
        <p className="empty">لا توجد مشاريع مطابقة للبحث.</p>
      )}
    </section>
  );
}