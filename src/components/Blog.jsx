
import SectionTitle from './SectionTitle';

const posts = [
  {
    id: 1,
    icon: '🔶',
    title: 'أساسيات Git و GitHub',
    excerpt: 'تعرفي على Git وإزاي تحفظي تعديلاتك وتشاركي مشاريعك على GitHub.',
    category: 'Git & GitHub',
    date: 'ملاحظات تعليمية'
  },
  {
    id: 2,
    icon: '⚛️',
    title: 'دليل شامل لتعلم React',
    excerpt: 'مقدمة عن Components و Props و State لبناء واجهات تفاعلية.',
    category: 'React',
    date: 'ملاحظات تعليمية'
  },
  {
    id: 3,
    icon: '💻',
    title: 'أفضل إضافات VS Code',
    excerpt: 'مجموعة أدوات وإضافات تساعد على تنظيم الكود وتسهيل البرمجة.',
    category: 'Development Tools',
    date: 'ملاحظات تعليمية'
  }
];

export default function Blog() {
  return (
    <section id="blog" className="section">
      <SectionTitle eyebrow="أحدث المقالات">
        أحدث المقالات
      </SectionTitle>

      <div className="blog-grid">
        {posts.map((post) => (
          <article className="blog-card" key={post.id}>
            <span className="blog-icon">{post.icon}</span>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <span className="blog-date">{post.date}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
