/**
 * Core TypeScript interfaces for Agentic Developer Portal
 */

// Repository information
export interface Repository {
  id: string;
  name: string;
  url: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  issues: number;
  pullRequests: number;
  lastUpdated: string;
  contributors: number;
  size: string;
  technologies: string[];
  defaultBranch: string;
}

// Agent task type definition
export interface AgentTaskDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  estimatedDuration: number;
  category: 'code' | 'quality' | 'security' | 'docs';
}

// Active agent task execution
export interface AgentTask {
  id: string;
  repositoryId: string;
  taskType: AgentTaskDefinition;
  startedAt: number;
  status: TaskStatus;
  logs: LogEntry[];
}

// Task execution result
export interface TaskExecution {
  id: string;
  repositoryId: string;
  taskType: string;
  status: 'success' | 'failure';
  startTime: number;
  endTime: number;
  logs: LogEntry[];
  result?: TaskResult;
  error?: string;
}

// Task result summary
export interface TaskResult {
  summary: string[];
  metrics: Record<string, number | string>;
  details: string;
}

// Log entry
export interface LogEntry {
  id: string;
  timestamp: number;
  type: 'info' | 'success' | 'error' | 'warning';
  message: string;
}

// Task status enum
export type TaskStatus = 'pending' | 'running' | 'success' | 'failure';

// Component prop types

export interface AppProps {}

export interface RepositoryListProps {
  repositories: Repository[];
  selectedRepo: Repository | null;
  onSelectRepository: (repo: Repository) => void;
}

export interface RepositoryOverviewProps {
  repository: Repository | null;
  onRunTask: (taskType: string) => void;
  isExecuting: boolean;
}

export interface AgentExecutionPanelProps {
  task: AgentTask;
  onTaskComplete: (result: TaskExecution) => void;
  onShowDetails: () => void;
}

export interface AgentStreamingLogsProps {
  logs: LogEntry[];
  isRunning: boolean;
  autoScroll?: boolean;
  maxVisibleLogs?: number;
}

export interface TaskDetailsModalProps {
  task: TaskExecution | null;
  isOpen: boolean;
  onClose: () => void;
  onRetry: () => void;
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  onClear?: () => void;
  icon?: 'search' | 'filter';
}

// Hook return types

export interface UseAgentExecutionReturn {
  status: TaskStatus;
  logs: LogEntry[];
  progress: number;
  elapsedTime: number;
  isRunning: boolean;
  error: string | null;
  retry: () => void;
}

export interface UseDebounceReturn<T> {
  debouncedValue: T;
  isDebouncing: boolean;
}
