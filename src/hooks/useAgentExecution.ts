/**
 * Custom React hooks for agent execution
 */

import { useEffect, useState, useCallback } from 'react';
import { AgentTask, TaskStatus, LogEntry, TaskExecution } from '../types/index';
import { executeAgentTask } from '../services/agentService';

/**
 * Hook for managing agent task execution
 */
export function useAgentExecution(task: AgentTask | null) {
  const [status, setStatus] = useState<TaskStatus>('pending');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [progress, setProgress] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TaskExecution | null>(null);

  // Handle logging
  const handleLog = useCallback((log: LogEntry) => {
    setLogs((prev) => [...prev, log]);
    // Update progress based on log count
    setProgress(Math.min((logs.length + 1) / 20 * 100, 95));
  }, [logs.length]);

  // Handle status change
  const handleStatusChange = useCallback(
    (newStatus: TaskStatus) => {
      setStatus(newStatus);
      setIsRunning(newStatus === 'running');

      if (newStatus === 'success' || newStatus === 'failure') {
        setProgress(100);
      }
    },
    []
  );

  // Main execution effect
  useEffect(() => {
    if (!task) return;

    setLogs([]);
    setProgress(0);
    setElapsedTime(0);
    setError(null);
    setStatus('pending');
    setIsRunning(false);

    // Execute the agent task
    executeAgentTask(task, handleLog, handleStatusChange)
      .then((executionResult) => {
        setResult(executionResult);
        if (executionResult.error) {
          setError(executionResult.error);
        }
      })
      .catch((err) => {
        setError(err.message || 'Task execution failed');
        setStatus('failure');
        setIsRunning(false);
      });
  }, [task, handleLog, handleStatusChange]);

  // Timer effect
  useEffect(() => {
    if (!isRunning && status === 'pending') return;

    const interval = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, status]);

  // Retry function
  const retry = useCallback(() => {
    // Reset state to trigger re-execution
    setLogs([]);
    setProgress(0);
    setElapsedTime(0);
    setError(null);
    setStatus('pending');
  }, []);

  return {
    status,
    logs,
    progress,
    elapsedTime,
    isRunning,
    error,
    result,
    retry,
  };
}

/**
 * Hook for debouncing values
 */
export function useDebounce<T>(value: T, delayMs: number = 300) {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  const [isDebouncing, setIsDebouncing] = useState(false);

  useEffect(() => {
    setIsDebouncing(true);

    const handler = setTimeout(() => {
      setDebouncedValue(value);
      setIsDebouncing(false);
    }, delayMs);

    return () => clearTimeout(handler);
  }, [value, delayMs]);

  return { debouncedValue, isDebouncing };
}

/**
 * Hook for managing previous value
 */
export function usePrevious<T>(value: T): T | undefined {
  const [previous, setPrevious] = useState<T>();

  useEffect(() => {
    setPrevious(value);
  }, [value]);

  return previous;
}

/**
 * Hook for local storage
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T) => {
      try {
        setStoredValue(value);
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.error(`Failed to save to localStorage: ${error}`);
      }
    },
    [key]
  );

  return [storedValue, setValue];
}
