# Component Documentation

## Overview

This document provides detailed API and usage documentation for all React components in the Agentic Developer Portal.

---

## Component Directory

### Layout & Container Components
- `App` - Main application wrapper
- `RepositoryList` - Sidebar with repository listing
- `RepositoryOverview` - Main content area with repo details

### Task Execution Components
- `AgentExecutionPanel` - Task execution interface
- `AgentStreamingLogs` - Log display with streaming
- `TaskDetailsModal` - Detailed task information

### Utility Components
- `SearchBar` - Reusable search input

---

## App Component

**Purpose:** Root component managing global state and orchestration

**Location:** `src/App.tsx`

### Props
```typescript
interface AppProps {}
// No props - this is the root component
```

### State
```typescript
{
  repositories: Repository[];
  selectedRepository: Repository | null;
  executingTask: AgentTask | null;
  taskHistory: TaskExecution[];
  showDetailsModal: boolean;
}
```

### Usage
```tsx
import App from './App';

export default App;
```

### Responsibilities
1. Load mock repositories on mount
2. Handle repository selection
3. Manage agent task lifecycle
4. Coordinate component communication
5. Maintain task execution history

### Key Methods

#### `handleSelectRepository(repo: Repository)`
Select a repository and update UI
```typescript
const handleSelectRepository = (repo: Repository) => {
  setSelectedRepository(repo);
  setExecutingTask(null); // Clear any running task
};
```

#### `handleRunTask(taskType: string)`
Initiate agent task execution
```typescript
const handleRunTask = (taskType: string) => {
  const task = createAgentTask(selectedRepository, taskType);
  setExecutingTask(task);
};
```

#### `handleTaskComplete(result: TaskExecution)`
Handle task completion
```typescript
const handleTaskComplete = (result: TaskExecution) => {
  setTaskHistory(prev => [result, ...prev]);
  setExecutingTask(null);
};
```

### Lifecycle Hooks
```typescript
useEffect(() => {
  // Load mock data on mount
  setRepositories(getMockRepositories());
}, []);
```

---

## RepositoryList Component

**Purpose:** Display searchable, selectable list of repositories

**Location:** `src/components/RepositoryList.tsx`

### Props
```typescript
interface RepositoryListProps {
  repositories: Repository[];
  selectedRepo: Repository | null;
  onSelectRepository: (repo: Repository) => void;
}
```

### Usage
```tsx
<RepositoryList
  repositories={repos}
  selectedRepo={selectedRepo}
  onSelectRepository={handleSelectRepository}
/>
```

### Features
- Real-time search with debouncing
- Language filter dropdown
- Visual selection highlight
- Keyboard navigation (arrow keys, Enter)
- Responsive scrolling
- Empty state handling

### State
```typescript
const [searchTerm, setSearchTerm] = useState('');
const [filterLanguage, setFilterLanguage] = useState('all');
```

### Internal Components
- Uses `SearchBar` for search input
- Renders filtered repository items
- Shows empty state message

### Filtering Logic
```typescript
const filteredRepos = repositories.filter(repo => {
  const matchesSearch = repo.name.toLowerCase()
    .includes(searchTerm.toLowerCase());
  const matchesLanguage = filterLanguage === 'all' || 
    repo.language === filterLanguage;
  return matchesSearch && matchesLanguage;
});
```

### Keyboard Support
- **Arrow Up/Down**: Navigate list items
- **Enter**: Select highlighted item
- **Type**: Focus search input

### Styling Classes
- `.repo-list` - Container
- `.repo-list-item` - Individual item
- `.repo-list-item.selected` - Selected item highlight
- `.repo-list-item:hover` - Hover state

---

## RepositoryOverview Component

**Purpose:** Display detailed repository information and trigger tasks

**Location:** `src/components/RepositoryOverview.tsx`

### Props
```typescript
interface RepositoryOverviewProps {
  repository: Repository | null;
  onRunTask: (taskType: string) => void;
  isExecuting: boolean;
}
```

### Usage
```tsx
<RepositoryOverview
  repository={selectedRepo}
  onRunTask={handleRunTask}
  isExecuting={!!executingTask}
/>
```

### Content Sections

#### 1. Header
```tsx
<div className="repo-header">
  <h1>{repo.name}</h1>
  <a href={repo.url}>{repo.url}</a>
</div>
```

#### 2. Metadata Cards
```tsx
<div className="metadata-grid">
  <MetadataCard icon="⭐" label="Stars" value={repo.stars} />
  <MetadataCard icon="🔀" label="Forks" value={repo.forks} />
  <MetadataCard icon="📋" label="Issues" value={repo.issues} />
  <MetadataCard icon="🔗" label="PRs" value={repo.pullRequests} />
</div>
```

#### 3. Technology Stack
```tsx
<div className="tech-stack">
  {repo.technologies.map(tech => (
    <Chip key={tech} label={tech} />
  ))}
</div>
```

#### 4. Action Area
```tsx
<div className="action-area">
  <TaskSelector onSelect={onRunTask} />
  <Button onClick={() => onRunTask('selected')} disabled={isExecuting}>
    Run Agent Task
  </Button>
</div>
```

### State
```typescript
const [selectedTaskType, setSelectedTaskType] = useState('');
```

### Conditional Rendering
- Shows empty state if `repository` is null
- Disables Run button if `isExecuting` is true
- Shows loading indicator during task execution

### Methods

#### `formatNumber(num: number): string`
Format large numbers (1200 → "1.2k")
```typescript
const formatNumber = (num: number) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toString();
};
```

### Styling Classes
- `.repo-overview` - Main container
- `.repo-header` - Header section
- `.metadata-grid` - Metadata cards container
- `.tech-stack` - Technology badges
- `.action-area` - Action buttons

---

## AgentExecutionPanel Component

**Purpose:** Manage and display agent task execution in real-time

**Location:** `src/components/AgentExecutionPanel.tsx`

### Props
```typescript
interface AgentExecutionPanelProps {
  task: AgentTask;
  onTaskComplete: (result: TaskExecution) => void;
  onShowDetails: () => void;
}
```

### Usage
```tsx
<AgentExecutionPanel
  task={executingTask}
  onTaskComplete={handleTaskComplete}
  onShowDetails={() => setShowDetailsModal(true)}
/>
```

### Key Features
- Real-time log streaming
- Status progression display
- Execution timer
- Auto-scroll to latest logs
- Retry functionality

### State
```typescript
const {
  status,
  logs,
  progress,
  elapsedTime,
  isRunning,
  error,
  retry
} = useAgentExecution(task);
```

### Sections

#### 1. Header
```tsx
<div className="execution-header">
  <h2>{task.taskType.name}</h2>
  <StatusBadge status={status} />
  <TimerDisplay seconds={elapsedTime} />
</div>
```

#### 2. Progress Bar
```tsx
<ProgressBar value={progress} max={100} />
```

#### 3. Log Display
```tsx
<AgentStreamingLogs
  logs={logs}
  isRunning={isRunning}
  autoScroll
/>
```

#### 4. Action Buttons
```tsx
<div className="actions">
  <Button 
    onClick={onShowDetails} 
    variant="secondary"
  >
    Details
  </Button>
  <Button 
    onClick={retry} 
    disabled={isRunning}
    variant="secondary"
  >
    Retry
  </Button>
</div>
```

### Status Display
```typescript
const statusConfig = {
  pending: { color: 'blue', icon: '⏳', label: 'Pending' },
  running: { color: 'blue', icon: '⚙️', label: 'Running' },
  success: { color: 'green', icon: '✓', label: 'Success' },
  failure: { color: 'red', icon: '✕', label: 'Failed' },
};
```

### Lifecycle
```typescript
useEffect(() => {
  if (!task) return;

  // Task execution starts here
  // Logs stream and update UI
  
  return () => {
    // Cleanup on unmount
  };
}, [task]);
```

### Methods

#### `handleRetry()`
Restart the agent task
```typescript
const handleRetry = () => {
  retry();
  // Task restarts with same parameters
};
```

### Styling Classes
- `.execution-panel` - Main container
- `.execution-header` - Header with title/status
- `.progress-section` - Progress bar area
- `.logs-section` - Log display container
- `.actions-section` - Action buttons

---

## AgentStreamingLogs Component

**Purpose:** Display real-time log streaming with formatting

**Location:** `src/components/AgentStreamingLogs.tsx`

### Props
```typescript
interface AgentStreamingLogsProps {
  logs: LogEntry[];
  isRunning: boolean;
  autoScroll?: boolean;
  maxVisibleLogs?: number;
}
```

### Usage
```tsx
<AgentStreamingLogs
  logs={logs}
  isRunning={isRunning}
  autoScroll={true}
  maxVisibleLogs={100}
/>
```

### Features
- Monospace font rendering
- Color-coded log types
- Icon indicators
- Timestamp display
- Auto-scroll to latest
- Copy-to-clipboard
- Syntax highlighting (future)

### Log Entry Structure
```typescript
interface LogEntry {
  id: string;
  timestamp: number;
  type: 'info' | 'success' | 'error' | 'warning';
  message: string;
}
```

### Log Type Styling
```typescript
const logTypeStyles = {
  info: { color: '#3B82F6', icon: '→', bg: '#EFF6FF' },
  success: { color: '#10B981', icon: '✓', bg: '#F0FDF4' },
  error: { color: '#EF4444', icon: '✕', bg: '#FEF2F2' },
  warning: { color: '#F59E0B', icon: '⚠️', bg: '#FFFBEB' },
};
```

### Sections

#### 1. Header with Copy Button
```tsx
<div className="logs-header">
  <span className="log-count">{logs.length} entries</span>
  <Button onClick={copyLogs} variant="icon">
    📋 Copy
  </Button>
</div>
```

#### 2. Log Container (Scrollable)
```tsx
<div className="log-container" ref={scrollContainer}>
  {visibleLogs.map(log => (
    <LogLine key={log.id} entry={log} />
  ))}
</div>
```

#### 3. Log Line Item
```tsx
<div className={`log-line log-${type}`}>
  <span className="log-icon">{logIcon}</span>
  <span className="log-timestamp">{formatTime(timestamp)}</span>
  <span className="log-message">{message}</span>
</div>
```

### Methods

#### `scrollToBottom()`
Auto-scroll to latest log entry
```typescript
useEffect(() => {
  if (autoScroll && scrollContainer.current) {
    scrollContainer.current.scrollTop = 
      scrollContainer.current.scrollHeight;
  }
}, [logs, autoScroll]);
```

#### `copyLogs()`
Copy all logs to clipboard
```typescript
const copyLogs = () => {
  const text = logs.map(l => l.message).join('\n');
  navigator.clipboard.writeText(text);
  showToast('Copied!');
};
```

### Performance
- Only render visible logs (virtual scrolling future)
- Limit to `maxVisibleLogs` for performance
- Debounce scroll events

### Styling Classes
- `.logs-container` - Main container
- `.logs-header` - Header area
- `.log-container` - Scrollable log area
- `.log-line` - Individual log entry
- `.log-{type}` - Type-specific styling (log-info, log-success, etc.)
- `.log-icon` - Icon indicator
- `.log-timestamp` - Time display
- `.log-message` - Message text

---

## TaskDetailsModal Component

**Purpose:** Display comprehensive task execution information

**Location:** `src/components/TaskDetailsModal.tsx`

### Props
```typescript
interface TaskDetailsModalProps {
  task: TaskExecution;
  isOpen: boolean;
  onClose: () => void;
  onRetry: () => void;
}
```

### Usage
```tsx
<TaskDetailsModal
  task={lastExecution}
  isOpen={showDetailsModal}
  onClose={() => setShowDetailsModal(false)}
  onRetry={handleRetry}
/>
```

### Sections

#### 1. Modal Header
```tsx
<div className="modal-header">
  <h2>Task Execution Details</h2>
  <Button onClick={onClose} variant="icon" aria-label="Close">
    ✕
  </Button>
</div>
```

#### 2. Metadata Section
```tsx
<div className="metadata">
  <InfoRow label="Task Type" value={task.taskType} />
  <InfoRow label="Repository" value={task.repositoryId} />
  <InfoRow label="Status" value={task.status} />
  <InfoRow label="Started" value={formatTime(task.startTime)} />
  <InfoRow label="Duration" value={calculateDuration(task)} />
</div>
```

#### 3. Execution Summary
```tsx
<div className="summary">
  <h3>Execution Summary</h3>
  <SummaryList items={task.result?.summary || []} />
</div>
```

#### 4. Full Log Display
```tsx
<div className="full-logs">
  <h3>Full Output</h3>
  <LogViewer logs={task.logs} />
</div>
```

#### 5. Actions
```tsx
<div className="modal-actions">
  <Button onClick={onClose} variant="secondary">
    Close
  </Button>
  <Button onClick={onRetry} variant="primary">
    Retry Task
  </Button>
</div>
```

### Accessibility
```typescript
// Modal attributes
<dialog
  open={isOpen}
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
>
```

### Keyboard Support
- **Escape**: Close modal (if not disabled)
- **Tab**: Focus trap within modal
- **Enter**: Activate focused button

### Styling Classes
- `.modal-overlay` - Semi-transparent background
- `.modal-dialog` - Modal container
- `.modal-header` - Header section
- `.modal-content` - Main content area
- `.modal-footer` - Action buttons
- `.metadata` - Metadata grid
- `.summary` - Execution summary
- `.full-logs` - Log display

---

## SearchBar Component

**Purpose:** Reusable search input with debouncing

**Location:** `src/components/SearchBar.tsx`

### Props
```typescript
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  onClear?: () => void;
  icon?: 'search' | 'filter';
}
```

### Usage
```tsx
const [searchTerm, setSearchTerm] = useState('');

<SearchBar
  value={searchTerm}
  onChange={setSearchTerm}
  placeholder="Search repositories..."
  debounceMs={300}
  icon="search"
/>
```

### Features
- Configurable debounce delay
- Clear button on focus
- Icon support
- Accessibility labels
- Keyboard support

### Debounce Implementation
```typescript
useEffect(() => {
  const timer = setTimeout(() => {
    onChange(value);
  }, debounceMs);

  return () => clearTimeout(timer);
}, [value, debounceMs, onChange]);
```

### Sections

#### 1. Input Area
```tsx
<div className="search-bar">
  <Icon type={icon} />
  <input
    type="text"
    value={value}
    onChange={(e) => setValue(e.target.value)}
    placeholder={placeholder}
    aria-label={placeholder}
  />
  {value && (
    <Button onClick={onClear} variant="icon" aria-label="Clear">
      ✕
    </Button>
  )}
</div>
```

### Styling Classes
- `.search-bar` - Container
- `.search-bar-icon` - Icon
- `.search-bar-input` - Input field
- `.search-bar-clear` - Clear button

---

## Hooks

### useAgentExecution

**Purpose:** Encapsulate agent execution logic

**Location:** `src/hooks/useAgentExecution.ts`

```typescript
const {
  status,        // 'pending' | 'running' | 'success' | 'failure'
  logs,          // LogEntry[]
  progress,      // number (0-100)
  elapsedTime,   // number (seconds)
  isRunning,     // boolean
  error,         // string | null
  retry          // () => void
} = useAgentExecution(task);
```

### useDebounce

**Purpose:** Debounce value changes

**Location:** `src/hooks/useDebounce.ts`

```typescript
const debouncedValue = useDebounce(value, delayMs);
```

---

## Styling Guide

### Global Styles

All components use CSS classes with consistent naming:
- `.component-name` - Main component container
- `.component-name-section` - Section within component
- `.component-name-item` - Item/child element
- `.component-name-item.active` - State modifier

### Color System

```css
--color-primary: #3B82F6;    /* Blue */
--color-success: #10B981;    /* Green */
--color-error: #EF4444;      /* Red */
--color-warning: #F59E0B;    /* Yellow */
--color-neutral-50: #F9FAFB;
--color-neutral-100: #F3F4F6;
--color-neutral-500: #6B7280;
--color-neutral-900: #111827;
```

### Spacing Scale

```css
--space-1: 8px;
--space-2: 16px;
--space-3: 24px;
--space-4: 32px;
--space-5: 40px;
```

### Typography

```css
--font-size-sm: 12px;
--font-size-base: 14px;
--font-size-lg: 16px;
--font-size-xl: 18px;
--font-size-2xl: 24px;
```

---

## Testing Components

### Unit Test Example
```typescript
import { render, screen } from '@testing-library/react';
import { RepositoryList } from './RepositoryList';

describe('RepositoryList', () => {
  it('filters repositories by search term', () => {
    const repos = [
      { id: '1', name: 'Frontend' },
      { id: '2', name: 'Backend' },
    ];

    render(
      <RepositoryList
        repositories={repos}
        onSelectRepository={jest.fn()}
      />
    );

    const searchInput = screen.getByPlaceholderText(/search/i);
    fireEvent.change(searchInput, { target: { value: 'Front' } });

    expect(screen.getByText('Frontend')).toBeVisible();
    expect(screen.queryByText('Backend')).not.toBeInTheDocument();
  });
});
```

---

## Best Practices

1. **Props Drilling Avoidance**
   - Use Context for deeply nested state
   - Consider state management library for complex apps

2. **Component Reusability**
   - Extract common components (SearchBar, Button)
   - Keep components focused and single-purpose

3. **Type Safety**
   - Define PropTypes in TypeScript interfaces
   - Use strict mode for better type checking

4. **Performance**
   - Use React.memo for expensive components
   - Memoize callbacks with useCallback
   - Optimize re-renders with proper dependencies

5. **Accessibility**
   - Include ARIA labels
   - Support keyboard navigation
   - Test with screen readers

6. **Testing**
   - Write unit tests for logic
   - Test user interactions
   - Test accessibility features

---

## Contributing

When creating new components:

1. Create component file in `src/components/`
2. Define TypeScript interfaces for props
3. Add JSDoc comments explaining purpose
4. Include unit tests
5. Document in this file
6. Follow styling conventions
7. Ensure accessibility standards

---

## Debugging Tips

### React DevTools
- Use Profiler to identify slow renders
- Check component state and props
- Timeline view for component lifecycle

### Browser DevTools
- Console for errors and warnings
- Network tab for API calls (future)
- Application tab for storage (future)

### Logging
```typescript
// Add debug logging
console.log('Component mounted:', { props });
console.log('State updated:', { newState });
```

---

## Component Checklist

Use this checklist when creating new components:

- [ ] TypeScript interfaces defined
- [ ] Props documented with JSDoc
- [ ] Component tested with unit tests
- [ ] Accessibility features included
- [ ] Keyboard navigation supported
- [ ] Error states handled
- [ ] Loading states considered
- [ ] Responsive design tested
- [ ] Performance optimized
- [ ] Styled consistently
- [ ] Added to documentation

---

## Quick Reference

| Component | Purpose | Location |
|-----------|---------|----------|
| App | Root component | src/App.tsx |
| RepositoryList | Repo listing | src/components/RepositoryList.tsx |
| RepositoryOverview | Repo details | src/components/RepositoryOverview.tsx |
| AgentExecutionPanel | Task execution | src/components/AgentExecutionPanel.tsx |
| AgentStreamingLogs | Log display | src/components/AgentStreamingLogs.tsx |
| TaskDetailsModal | Task details | src/components/TaskDetailsModal.tsx |
| SearchBar | Search input | src/components/SearchBar.tsx |

---

**Last Updated:** May 2024
