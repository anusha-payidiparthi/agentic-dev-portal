/**
 * Agent Execution Panel Component
 * Manages and displays agent task execution in real-time
 */

import React, { useEffect } from 'react';
import { RotateCcw, Info } from 'lucide-react';
import { AgentExecutionPanelProps } from '../types/index';
import { useAgentExecution } from '../hooks/useAgentExecution';
import AgentStreamingLogs from './AgentStreamingLogs';

export const AgentExecutionPanel: React.FC<AgentExecutionPanelProps> = ({
  task,
  onTaskComplete,
  onShowDetails,
}) => {
  const {
    status,
    logs,
    progress,
    elapsedTime,
    isRunning,
    error,
    result,
    retry: retryExecution,
  } = useAgentExecution(task);

  // Notify parent when task completes
  useEffect(() => {
    if (result && (status === 'success' || status === 'failure')) {
      onTaskComplete(result);
    }
  }, [result, status, onTaskComplete]);

  const statusConfig = {
    pending: { icon: '⏳', label: 'Pending', color: '#3B82F6' },
    running: { icon: '⚙️', label: 'Running', color: '#3B82F6' },
    success: { icon: '✓', label: 'Success', color: '#10B981' },
    failure: { icon: '✕', label: 'Failed', color: '#EF4444' },
  };

  const config = statusConfig[status] || statusConfig.pending;

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const handleRetry = () => {
    retryExecution();
  };

  return (
    <div className="execution-panel">
      {/* Header with Status */}
      <div className="execution-header">
        <div className="header-info">
          <h2 className="task-title">
            {task.taskType.icon} {task.taskType.name}
          </h2>
          <div
            className={`status-badge status-${status}`}
            style={{ borderColor: config.color }}
          >
            <span className="status-icon" style={{ color: config.color }}>
              {config.icon}
            </span>
            <span className="status-label">{config.label}</span>
          </div>
        </div>

        <div className="header-timer">
          <span className="timer-label">Duration</span>
          <span className="timer-value">{formatTime(elapsedTime)}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-section">
        <div className="progress-bar-container">
          <div
            className="progress-bar-fill"
            style={{
              width: `${progress}%`,
              backgroundColor: config.color,
            }}
          >
            <span className="progress-text">{Math.round(progress)}%</span>
          </div>
        </div>
      </div>

      {/* Task Description */}
      <div className="task-description-section">
        <p className="description">{task.taskType.description}</p>
      </div>

      {/* Streaming Logs */}
      <div className="logs-section">
        <AgentStreamingLogs
          logs={logs}
          isRunning={isRunning}
          autoScroll={true}
          maxVisibleLogs={100}
        />
      </div>

      {/* Error Display */}
      {error && (
        <div className="error-section">
          <span className="error-icon">⚠️</span>
          <span className="error-message">{error}</span>
        </div>
      )}

      {/* Action Buttons */}
      <div className="actions-section">
        <button
          onClick={onShowDetails}
          className="btn btn-secondary"
          disabled={logs.length === 0}
          title="View detailed task information"
          aria-label="View task details"
        >
          <Info size={16} />
          Details
        </button>

        <button
          onClick={handleRetry}
          className={`btn ${status === 'failure' ? 'btn-primary' : 'btn-secondary'}`}
          disabled={isRunning}
          title={isRunning ? 'Task is running' : 'Retry task execution'}
          aria-label="Retry task"
        >
          <RotateCcw size={16} />
          Retry
        </button>
      </div>

      {/* Completion Message */}
      {status === 'success' && (
        <div className="completion-message success">
          ✓ Task completed successfully!
        </div>
      )}

      {status === 'failure' && (
        <div className="completion-message failure">
          ✕ Task failed. Please review the logs or try again.
        </div>
      )}
    </div>
  );
};

export default AgentExecutionPanel;
