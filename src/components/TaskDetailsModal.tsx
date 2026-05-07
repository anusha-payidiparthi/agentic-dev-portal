/**
 * Task Details Modal Component
 * Displays comprehensive task execution information
 */

import React, { useEffect } from 'react';
import { X, RotateCcw } from 'lucide-react';
import { TaskDetailsModalProps } from '../types/index';
import AgentStreamingLogs from './AgentStreamingLogs';

export const TaskDetailsModal: React.FC<TaskDetailsModalProps> = ({
  task,
  isOpen,
  onClose,
  onRetry,
}) => {
  // Handle Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !task) {
    return null;
  }

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  const formatDuration = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}m ${secs}s`;
  };

  const statusColor = task.status === 'success' ? '#10B981' : '#EF4444';
  const statusIcon = task.status === 'success' ? '✓' : '✕';

  return (
    <>
      {/* Overlay */}
      <div className="modal-overlay" onClick={onClose} />

      {/* Modal */}
      <dialog
        className="task-details-modal"
        open={isOpen}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Header */}
        <div className="modal-header">
          <h2 id="modal-title">Task Execution Details</h2>
          <button
            onClick={onClose}
            className="modal-close-btn"
            aria-label="Close modal"
            type="button"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="modal-content">
          {/* Metadata Section */}
          <div className="metadata-section">
            <div className="metadata-grid">
              <div className="metadata-item">
                <label>Task Type</label>
                <span className="value">{task.taskType}</span>
              </div>

              <div className="metadata-item">
                <label>Repository</label>
                <span className="value">{task.repositoryId}</span>
              </div>

              <div className="metadata-item">
                <label>Status</label>
                <span className="value" style={{ color: statusColor }}>
                  {statusIcon} {task.status.toUpperCase()}
                </span>
              </div>

              <div className="metadata-item">
                <label>Duration</label>
                <span className="value">
                  {formatDuration(task.endTime - task.startTime)}
                </span>
              </div>

              <div className="metadata-item full-width">
                <label>Started</label>
                <span className="value">{formatTime(task.startTime)}</span>
              </div>

              <div className="metadata-item full-width">
                <label>Completed</label>
                <span className="value">{formatTime(task.endTime)}</span>
              </div>
            </div>
          </div>

          {/* Execution Summary */}
          {task.result && (
            <div className="summary-section">
              <h3>Execution Summary</h3>

              <div className="summary-list">
                {task.result.summary?.map((item, idx) => (
                  <div key={idx} className="summary-item">
                    {item}
                  </div>
                ))}
              </div>

              {/* Metrics */}
              {task.result.metrics && Object.keys(task.result.metrics).length > 0 && (
                <div className="metrics-grid">
                  {Object.entries(task.result.metrics).map(([key, value]) => (
                    <div key={key} className="metric-card">
                      <span className="metric-label">{key}</span>
                      <span className="metric-value">{value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Error Display */}
          {task.error && (
            <div className="error-section">
              <h3>Error Information</h3>
              <div className="error-message">
                <span className="error-icon">⚠️</span>
                <p>{task.error}</p>
              </div>
            </div>
          )}

          {/* Full Logs */}
          <div className="logs-section">
            <h3>Full Execution Log</h3>
            <AgentStreamingLogs
              logs={task.logs}
              isRunning={false}
              autoScroll={false}
              maxVisibleLogs={200}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button
            onClick={onClose}
            className="btn btn-secondary"
            type="button"
          >
            Close
          </button>

          <button
            onClick={() => {
              onRetry();
              onClose();
            }}
            className="btn btn-primary"
            type="button"
            title="Retry the same task"
          >
            <RotateCcw size={16} />
            Retry Task
          </button>
        </div>
      </dialog>
    </>
  );
};

export default TaskDetailsModal;
