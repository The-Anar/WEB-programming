
import { useState, useMemo } from 'react';
import useFetch from '../hooks/useFetch.js';
import RepositoryCard from '../components/RepositoryCard.jsx';
import Loading from '../components/Loading.jsx';

const GITHUB_USERNAME = 'The-Anar';

function Projects() {
  const { data: repositories, loading, error } = useFetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
  );

  const [selectedLanguage, setSelectedLanguage] = useState('All');

  const languages = useMemo(() => {
    if (!repositories) return ['All'];

    const uniqueLanguages = [
      ...new Set(
        repositories
          .map((repo) => repo.language)
          .filter(Boolean)
      )
    ];

    return ['All', ...uniqueLanguages.sort()];
  }, [repositories]);

  const filteredRepositories = useMemo(() => {
    if (!repositories) return [];

    if (selectedLanguage === 'All') {
      return repositories;
    }

    return repositories.filter(
      (repo) => repo.language === selectedLanguage
    );
  }, [repositories, selectedLanguage]);

  if (loading) {
    return <Loading message="Loading your GitHub repositories..." />;
  }

  if (error) {
    return (
      <section className="error-message">
        <h2>Unable to load repositories</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Try again
        </button>
      </section>
    );
  }

  return (
    <section className="projects-page">
      <div className="projects-heading">
        <div>
          <p className="eyebrow">MY WORK</p>
          <h1>Projects<span className="accent-dot">.</span></h1>
          <p className="projects-description">
            A collection of my GitHub repositories and development projects.
          </p>
        </div>

        <div className="project-count">
          <strong>{filteredRepositories.length}</strong>
          <span>Projects</span>
        </div>
      </div>

      <div className="filter-section">
        <span className="filter-label">FILTER BY LANGUAGE</span>

        <div className="language-filters">
          {languages.map((language) => (
            <button
              key={language}
              className={
                selectedLanguage === language
                  ? 'filter-button selected'
                  : 'filter-button'
              }
              onClick={() => setSelectedLanguage(language)}
            >
              {language}
            </button>
          ))}
        </div>
      </div>

      {filteredRepositories.length > 0 ? (
        <div className="repository-grid">
          {filteredRepositories.map((repo) => (
            <RepositoryCard key={repo.id} repo={repo} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No projects found</h2>
          <p>There are no repositories for this language.</p>
        </div>
      )}
    </section>
  );
}

export default Projects;
