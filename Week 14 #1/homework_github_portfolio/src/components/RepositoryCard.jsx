
import { Link } from 'react-router-dom';

function RepositoryCard({ repo }) {
  return (
    <article className="repository-card">
      <div className="repository-card-top">
        <span className="repo-icon">⌘</span>
        <span className="repo-visibility">
          {repo.private ? 'Private' : 'Public'}
        </span>
      </div>

      <h3>
        <Link to={`/projects/${encodeURIComponent(repo.name)}`}>
          {repo.name}
        </Link>
      </h3>

      <p className="repo-description">
        {repo.description || 'No description available.'}
      </p>

      <div className="repo-meta">
        <span>
          <span className="language-dot"></span>
          {repo.language || 'Not specified'}
        </span>

        <span>★ {repo.stargazers_count}</span>

        <span>⑂ {repo.forks_count}</span>
      </div>

      <div className="repo-updated">
        Updated {new Date(repo.updated_at).toLocaleDateString()}
      </div>
    </article>
  );
}

export default RepositoryCard;
