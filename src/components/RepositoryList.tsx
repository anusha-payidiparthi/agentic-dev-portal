/**
 * Repository List Component
 * Displays searchable and filterable list of repositories
 */

import React, { useState, useMemo } from 'react';
import { GitBranch, Star } from 'lucide-react';
import { RepositoryListProps } from '../types/index';
import { getAvailableLanguages } from '../services/mockData';
import SearchBar from './SearchBar';

export const RepositoryList: React.FC<RepositoryListProps> = ({
  repositories,
  selectedRepo,
  onSelectRepository,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLanguage, setFilterLanguage] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const languages = useMemo(() => getAvailableLanguages(), []);

  const filteredRepos = useMemo(() => {
    return repositories.filter((repo) => {
      const matchesSearch = repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        repo.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLanguage = filterLanguage === 'all' || repo.language === filterLanguage;
      return matchesSearch && matchesLanguage;
    });
  }, [repositories, searchTerm, filterLanguage]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filteredRepos.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredRepos[selectedIndex]) {
        onSelectRepository(filteredRepos[selectedIndex]);
      }
    }
  };

  React.useEffect(() => {
    setSelectedIndex(0);
  }, [searchTerm, filterLanguage]);

  return (
    <div className="repository-list">
      <div className="list-header">
        <h2>📂 Repositories</h2>
        <span className="repo-count">{filteredRepos.length}</span>
      </div>

      <div className="search-section">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search repositories..."
          debounceMs={300}
          icon="search"
        />
      </div>

      <div className="filter-section">
        <select
          value={filterLanguage}
          onChange={(e) => setFilterLanguage(e.target.value)}
          className="language-filter"
          aria-label="Filter by language"
        >
          <option value="all">All Languages</option>
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </div>

      <div
        className="repos-container"
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="listbox"
        aria-label="Repository list"
      >
        {filteredRepos.length === 0 ? (
          <div className="empty-state">
            <p>No repositories found</p>
            <p className="empty-hint">Try adjusting your search or filter</p>
          </div>
        ) : (
          filteredRepos.map((repo, index) => (
            <button
              key={repo.id}
              onClick={() => {
                onSelectRepository(repo);
                setSelectedIndex(index);
              }}
              className={`repo-item ${
                selectedRepo?.id === repo.id ? 'selected' : ''
              } ${selectedIndex === index ? 'focused' : ''}`}
              aria-selected={selectedRepo?.id === repo.id}
              role="option"
            >
              <div className="repo-header">
                <span className="repo-icon">
                  <GitBranch size={16} />
                </span>
                <span className="repo-name">{repo.name}</span>
              </div>

              <div className="repo-meta">
                <span className="repo-language">{repo.language}</span>
                <span className="repo-stars">
                  <Star size={14} />
                  {repo.stars >= 1000 ? (repo.stars / 1000).toFixed(1) + 'k' : repo.stars}
                </span>
              </div>

              <p className="repo-description">{repo.description}</p>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default RepositoryList;
