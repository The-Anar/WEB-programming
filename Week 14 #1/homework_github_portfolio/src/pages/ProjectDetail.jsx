
import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import Loading from '../components/Loading.jsx';

const GITHUB_USERNAME = 'The-Anar';

function ProjectDetail() {
  const { name } = useParams();

  const repositoryUrl =
    `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(name)}`;

  const commitsUrl =
    `https://api.github.com/repos/${GITHUB_USERNAME}/${encodeURIComponent(name)}/commits?per_page=3`;

  const {
    data: repository,
    loading: repositoryLoading,
    error: repositoryError
  } = useFetch(repositoryUrl);

  const {
    data: commits,
    loading: commitsLoading,
    error: commitsError
  } = useFetch(commitsUrl);

  if (repositoryLoading) {
    return <Loading message="Loading repository details..." />;
  }

  if (repositoryError) {
    return (
      <section className="error-message">
        <h2>Unable to load project</h2>
        <p>{repositoryError}</p>
        <Link to="/projects" className="primary-button">
          Back to Projects
        </Link>
      </section>
    );
  }

  if (!repository) return null;

  return (
    <section className="project-detail-page">
      <Link to="/projects" className="back-link">
        ← Back to Projects
      </Link>

      <div className="detail-header">
        <p className="eyebrow">GITHUB REPOSITORY</p>

        <h1>{repository.name}</h1>

        <p className="detail-description">
          {repository.description || 'No description available.'}
        </p>

        <div className="detail-stats">
          <span>★ {repository.stargazers_count} Stars</span>
          <span>⑂ {repository.forks_count} Forks</span>
          <span>{repository.language || 'Unknown language'}</span>
          <span>{repository.private ? 'Private' : 'Public'}</span>
        </div>

        <a
          href={repository.html_url}
          target="_blank"
          rel="noreferrer"
          className="primary-button"
        >
          View Repository on GitHub ↗
        </a>
      </div>

      <div className="detail-information">
        <h2>Repository Information</h2>

        <div className="information-grid">
          <div className="information-item">
            <span>Created</span>
            <strong>
              {new Date(repository.created_at).toLocaleDateString()}
            </strong>
          </div>

          <div className="information-item">
            <span>Last Updated</span>
            <strong>
              {new Date(repository.updated_at).toLocaleDateString()}
            </strong>
          </div>

          <div className="information-item">
            <span>Default Branch</span>
            <strong>{repository.default_branch}</strong>
          </div>

          <div className="information-item">
            <span>Open Issues</span>
            <strong>{repository.open_issues_count}</strong>
          </div>
        </div>
      </div>

      <div className="commits-section">
        <h2>Latest 3 Commits</h2>
        <p className="section-description">
          Recent development activity in this repository.
        </p>

        {commitsLoading ? (
          <Loading message="Loading recent commits..." />
        ) : commitsError ? (
          <p className="error-text">
            Unable to load commits: {commitsError}
          </p>
        ) : commits && commits.length > 0 ? (
          <div className="commit-list">
            {commits.map((commit) => (
              <article className="commit-card" key={commit.sha}>
                <div className="commit-indicator"></div>

                <div className="commit-content">
                  <h3>
                    {commit.commit.message.split('\n')[0]}
                  </h3>

                  <p>
                    {commit.commit.author?.name || 'Unknown author'}
                    {' · '}
                    {new Date(
                      commit.commit.author?.date
                    ).toLocaleDateString()}
                  </p>

                  <code>{commit.sha.substring(0, 7)}</code>
                </div>

                <a
                  href={commit.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="commit-link"
                >
                  View ↗
                </a>
              </article>
            ))}
          </div>
        ) : (
          <p>No commits available for this repository.</p>
        )}
      </div>
    </section>
  );
}

export default ProjectDetail;
