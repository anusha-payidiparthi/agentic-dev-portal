/**
 * Agent Streaming Logs Component
 * Displays real-time log output with streaming animation
 */

import React, { useEffect, useRef } from 'react';
import { Copy, Check } from 'lucide-react';
import { AgentStreamingLogsProps } from '../types/index';
import { formatLogsAsText } from '../services/agentService';

export const AgentStreamingLogs: React.FC<AgentStreamingLogsProps> = ({
  logs,
  isRunning,
  autoScroll = true,
  maxVisibleLogs = 100,
}) => {
  const scrollContainer = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = React.useState(false);

  // Auto-scroll to bottom when new logs arrive
  useEffect(() => {
    if (autoScroll && scrollContainer.current) {
      scrollContainer.current.scrollTop = scrollContainer.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  // Limit visible logs for performance
  const visibleLogs = logs.slice(-maxVisibleLogs);

  const handleCopy = async () => {
    try {
      const text = formatLogsAsText(logs);
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy logs:', err);
    }
  };

  // Log type styling configuration
  const logTypeConfig = {
    info: { icon: '→', color: '#3B82F6', bgColor: '#EFF6FF' },
    success: { icon: '✓', color: '#10B981', bgColor: '#F0FDF4' },
    error: { icon: '✕', color: '#EF4444', bgColor: '#FEF2F2' },
    warning: { icon: '⚠️', color: '#F59E0B', bgColor: '#FFFBEB' },
  };

  return (
    <div className="streaming-logs">
      {/* Header */}
      <div className="logs-header">
        <div className="header-left">
          <h3>Execution Log</h3>
          <span className="log-count">{logs.length} entries</span>
          {isRunning && <span className="running-indicator">● Running</span>}
        </div>
        <button
          onClick={handleCopy}
          className="copy-button"
          title="Copy all logs"
          aria-label="Copy logs to clipboard"
        >
          {copied ? (
            <>
              <Check size={16} />
              Copied!
            </>
          ) : (
            <>
              <Copy size={16} />
              Copy
            </>
          )}
        </button>
      </div>

      {/* Logs Container */}
      <div className="logs-container" ref={scrollContainer} role="log">
        {visibleLogs.length === 0 ? (
          <div className="logs-empty">
            <p>Waiting for execution logs...</p>
          </div>
        ) : (
          visibleLogs.map((log) => {
            const config = logTypeConfig[log.type] || logTypeConfig.info;
            const time = new Date(log.timestamp).toLocaleTimeString();

            return (
              <div
                key={log.id}
                className={`log-entry log-${log.type}`}
                style={{ borderLeftColor: config.color, backgroundColor: config.bgColor }}
              >
                <span className="log-timestamp">{time}</span>
                <span className="log-icon" style={{ color: config.color }}>
                  {config.icon}
                </span>
                <span className="log-message">{log.message}</span>
              </div>
            );
          })
        )}

        {/* Streaming indicator */}
        {isRunning && visibleLogs.length > 0 && (
          <div className="log-streaming-indicator">
            <span className="pulse">●</span> Processing...
          </div>
        )}
      </div>

      {/* Footer Info */}
      {logs.length > maxVisibleLogs && (
        <div className="logs-footer">
          <p>Showing {visibleLogs.length} of {logs.length} entries</p>
        </div>
      )}
    </div>
  );
};

export default AgentStreamingLogs;
