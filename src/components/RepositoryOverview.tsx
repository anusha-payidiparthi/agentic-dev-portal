/**
 * Repository Overview Component
 * Displays detailed repository information and task trigger
 */

import React, { useState } from 'react';
import { ExternalLink, Code2, Users, Calendar } from 'lucide-react';
import { RepositoryOverviewProps } from '../types/index';
import { AGENT_TASK_TYPES, formatNumber } from '../services/mockData';

export const RepositoryOverview: React.FC<RepositoryOverviewProps> = ({
  repository,
  onRunTask,
  isExecuting,
}) => {
  const [selectedTaskId, setSelectedTaskId] = useState(AGENT_TASK_TYPES[0].id);

  if (!repository) {
    return (
      <div className="repository-overview empty">
        <div className="empty-state">
          <p>👈 Select a repository to view details</p>
          <p className="empty-hint">Choose from the list on the left</p>
        </div>
      </div>
    );
  }

  const handleRunTask = () => {
    onRunTask(selectedTaskId);
  };

  return (
    <div className="repository-overview">
      {/* Header */}
      <div className="overview-header">
        <div className="header-title">
          <h1>{repository.name}</h1>
          <a
            href={repository.url}
            target="_blank"
            rel="noopener noreferrer"
            className="repo-url"
            title="Open on GitHub"
          >
            <ExternalLink size={16} />
            {repository.url.replace('https://github.com/', '')}
          </a>
        </div>
        <p className="repo-description">{repository.description}</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">⭐</span>
          <span className="stat-label">Stars</span>
          <span className="stat-value">{formatNumber(repository.stars)}</span>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🔀</span>
          <span className="stat-label">Forks</span>
          <span className="stat-value">{formatNumber(repository.forks)}</span>
        </div>

        <div className="stat-card">
          <span className="stat-icon">📋</span>
          <span className="stat-label">Issues</span>
          <span className="stat-value">{formatNumber(repository.issues)}</span>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🔗</span>
          <span className="stat-label">PRs</span>
          <span className="stat-value">{formatNumber(repository.pullRequests)}</span>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="tech-stack-section">
        <h3>
          <Code2 size={18} />
          Technology Stack
        </h3>
        <div className="tech-chips">
          {repository.technologies.map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Additional Info */}
      <div className="info-grid">
        <div className="info-item">
          <span className="info-label">
            <Users size={16} />
            Contributors
          </span>
          <span className="info-value">{repository.contributors}</span>
        </div>

        <div className="info-item">
          <span className="info-label">
            <Calendar size={16} />
            Last Updated
          </span>
          <span className="info-value">{repository.lastUpdated}</span>
        </div>

        <div className="info-item">
          <span className="info-label">📦 Size</span>
          <span className="info-value">{repository.size}</span>
        </div>

        <div className="info-item">
          <span className="info-label">🌳 Default Branch</span>
          <span className="info-value">{repository.defaultBranch}</span>
        </div>
      </div>

      {/* Task Trigger Section */}
      <div className="task-trigger-section">
        <h3>🤖 Run Agent Task</h3>
        <p className="section-description">
          Select an AI agent task to automate repository improvements
        </p>

        <div className="task-selector">
          <select
            value={selectedTaskId}
            onChange={(e) => setSelectedTaskId(e.target.value)}
            disabled={isExecuting}
            className="task-select"
            aria-label="Select agent task"
          >
            {AGENT_TASK_TYPES.map((task) => (
              <option key={task.id} value={task.id}>
                {task.icon} {task.name}
              </option>
            ))}
          </select>
        </div>

        {/* Task Description */}
        <div className="task-description">
          {AGENT_TASK_TYPES.find((t) => t.id === selectedTaskId) && (
            <>
              <p>
                {AGENT_TASK_TYPES.find((t) => t.id === selectedTaskId)?.description}
              </p>
              <p className="duration">
                ⏱️ Estimated Duration:{' '}
                {AGENT_TASK_TYPES.find((t) => t.id === selectedTaskId)?.estimatedDuration}s
              </p>
            </>
          )}
        </div>

        <button
          onClick={handleRunTask}
          disabled={isExecuting}
          className={`run-button ${isExecuting ? 'loading' : ''}`}
          aria-busy={isExecuting}
        >
          {isExecuting ? (
            <>
              <span className="spinner">⚙️</span>
              Running...
            </>
          ) : (
            <>
              ▶️ Run Agent Task
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default RepositoryOverview;
