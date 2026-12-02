import SectionTitle from './SectionTitle';
import { useFetch } from '../hooks/useFetch';

const GITHUB_USER = 'YOUR_GITHUB_USERNAME'; // اكتبي اسم مستخدم GitHub الخاص بك
const REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`;

export default function GithubRepos() {
  const { status, data: repos, error, refetch } = useFetch(REPOS_URL);

  return (
    <section id="github" className="section">
      <SectionTitle eyebrow="من GitHub">آخر حاجات اشتغلت عليها</SectionTitle>

      {status === 'loading' && (
        <div className="repos">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="repo skeleton" />
          ))}
        </div>
      )}

      {status === 'error' && (
        <div className="empty">
          <p>معرفناش نجيب الريبوهات: {error}</p>
          <button className="btn ghost" onClick={refetch}>جرّب تاني ↻</button>
        </div>
      )}

      {status === 'success' && (
        <div className="repos">
          {repos.map((repo) => (
            <a key={repo.id} className="repo" href={repo.html_url} target="_blank" rel="noreferrer">
              <h3>{repo.name}</h3>
              <p>{repo.description || 'من غير وصف'}</p>
              <div className="repo-meta">
                {repo.language && <span>● {repo.language}</span>}
                <span>⭐ {repo.stargazers_count.toLocaleString()}</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}