
import useFetch from '../hooks/useFetch.js';
import Loading from '../components/Loading.jsx';

const GITHUB_USERNAME = 'The-Anar';

function About() {
  const { data: user, loading, error } = useFetch(
    `https://api.github.com/users/${GITHUB_USERNAME}`
  );

  if (loading) {
    return <Loading message="Loading GitHub profile..." />;
  }

  if (error) {
    return (
      <section className="error-message">
        <h2>Unable to load profile</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Try again
        </button>
      </section>
    );
  }

  if (!user) return null;

  return (
    <section className="about-page">
      <div className="about-label">
        <span className="status-dot"></span>
        GITHUB PROFILE
      </div>

      <div className="profile-layout">
        <div className="profile-image-wrapper">
          <img
            className="profile-avatar"
            src={user.avatar_url}
            alt={`${user.login}'s GitHub avatar`}
          />
        </div>

        <div className="profile-information">
          <p className="eyebrow">HELLO, I'M</p>
          <h1>{user.name || user.login}</h1>
          <p className="profile-username">@{user.login}</p>

          <p className="profile-bio">
            {user.bio || 'Computer Engineering student at Gachon University.'}
          </p>

          <div className="profile-location">
            {user.location && <span>📍 {user.location}</span>}
            {user.company && <span> · {user.company}</span>}
          </div>

          <div className="profile-stats">
            <div className="stat-item">
              <strong>{user.public_repos}</strong>
              <span>Repositories</span>
            </div>

            <div className="stat-item">
              <strong>{user.followers}</strong>
              <span>Followers</span>
            </div>

            <div className="stat-item">
              <strong>{user.following}</strong>
              <span>Following</span>
            </div>
          </div>

          <a
            className="primary-button"
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub Profile ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
