# Technical Architecture

## System Overview

The Agentic Developer Portal is a client-side React application with a modular component architecture. All data is mocked, enabling development without backend dependencies.

```
┌─────────────────────────────────────────────────────┐
│           React Application (Client)                │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌──────────────────────────────────────────────┐  │
│  │         App Component (State Manager)        │  │
│  └─────┬────────────────────────────────────────┘  │
│        │                                           │
│        ├─→ ┌──────────────────────────┐           │
│        │   │  RepositoryList          │           │
│        │   │  - Search & Filter       │           │
│        │   │  - Selection             │           │
│        │   └──────────────────────────┘           │
│        │                                           │
│        ├─→ ┌──────────────────────────┐           │
│        │   │  RepositoryOverview      │           │
│        │   │  - Metadata Display      │           │
│        │   │  - Task Trigger          │           │
│        │   └──────────────────────────┘           │
│        │                                           │
│        ├─→ ┌──────────────────────────┐           │
│        │   │ AgentExecutionPanel      │           │
│        │   │  - Task Execution        │           │
│        │   │  - Streaming Logs        │           │
│        │   │  - Status Updates        │           │
│        │   └──────────────────────────┘           │
│        │                                           │
│        └─→ ┌──────────────────────────┐           │
│            │ TaskDetailsModal         │           │
│            │  - Full Execution Info   │           │
│            │  - Retry Logic           │           │
│            └──────────────────────────┘           │
│                                                     │
│  Services Layer:                                   │
│  ├─ mockData.ts          (Mock data provider)     │
│  ├─ agentService.ts      (Agent simulation)       │
│  └─ useAgentExecution.ts (Execution hook)         │
│                                                     │
│  Types Layer:                                      │
│  └─ index.ts             (TypeScript interfaces)  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

## Component Hierarchy

### App Component (Root)

**Responsibilities:**
- Manage global application state
- Handle repository selection
- Manage agent execution state
- Coordinate between components

**State:**
```typescript
interface AppState {
  repositories: Repository[];
  selectedRepository: Repository | null;
  executingTask: AgentTask | null;
  taskHistory: TaskExecution[];
  showDetailsModal: boolean;
}
```

**Props Flow:**
```
App (manages state)
├─→ RepositoryList (receives repos, sends selection)
├─→ RepositoryOverview (receives repo, sends task trigger)
├─→ AgentExecutionPanel (receives task, manages execution)
└─→ TaskDetailsModal (receives task details, sends close)
```

---

### Component: RepositoryList

**Purpose:** Display searchable, filterable list of repositories

**Props:**
```typescript
interface RepositoryListProps {
  repositories: Repository[];
  selectedRepo: Repository | null;
  onSelectRepository: (repo: Repository) => void;
}
```

**State:**
```typescript
const [searchTerm, setSearchTerm] = useState('');
const [filterLanguage, setFilterLanguage] = useState('');
```

**Key Features:**
- Real-time search with debouncing
- Language filter dropdown
- Keyboard navigation support
- Visual selection highlight
- Responsive scrolling

**Renders:**
- SearchBar component (reusable)
- Repository items with icons
- Empty state message
- Loading skeleton (future)

---

### Component: RepositoryOverview

**Purpose:** Display repository metadata and trigger agent tasks

**Props:**
```typescript
interface RepositoryOverviewProps {
  repository: Repository;
  onRunTask: (taskType: string) => void;
  isExecuting: boolean;
}
```

**Content Areas:**
1. **Header Section**
   - Repository name and URL
   - Star count, forks, issues

2. **Metadata Cards**
   - Technology stack
   - Contributor count
   - Last updated
   - Repository size

3. **Action Area**
   - Task type selector dropdown
   - "Run Agent Task" button

**Renders:**
- Icon indicators for tech stack
- Formatted numbers (1.2k vs 1200)
- Task type selector
- Disabled state when executing

---

### Component: AgentExecutionPanel

**Purpose:** Manage and display agent task execution

**Props:**
```typescript
interface AgentExecutionPanelProps {
  task: AgentTask;
  onTaskComplete: (result: TaskExecution) => void;
  onShowDetails: () => void;
}
```

**State:**
```typescript
const {
  status,
  logs,
  progress,
  elapsedTime,
  retryCount
} = useAgentExecution(task);
```

**Key Features:**
- Real-time log streaming simulation
- Status progression display
- Execution timer
- Auto-scroll to latest logs
- Retry functionality

**Lifecycle:**
1. Mount: Trigger `startAgentExecution()`
2. Running: Stream logs every 500ms
3. Complete: Update status, show actions
4. Cleanup: Clear timeout/intervals on unmount

**Renders:**
- AgentStreamingLogs component
- Status header with progress
- Duration display
- Details and retry buttons

---

### Component: AgentStreamingLogs

**Purpose:** Display real-time streaming log output

**Props:**
```typescript
interface AgentStreamingLogsProps {
  logs: LogEntry[];
  isRunning: boolean;
  autoScroll?: boolean;
}
```

**Log Entry Format:**
```typescript
interface LogEntry {
  id: string;
  timestamp: number;
  type: 'info' | 'success' | 'error' | 'warning';
  message: string;
}
```

**Features:**
- Monospace font rendering
- Color-coded by log type
- Icon indicators (✓, →, ✕, ⚠️)
- Virtual scrolling for large logs
- Copy-to-clipboard button

**Styling:**
- Dark background for readability
- High contrast colors
- Proper line height for legibility
- Horizontal scroll for long lines

---

### Component: TaskDetailsModal

**Purpose:** Display comprehensive task execution details

**Props:**
```typescript
interface TaskDetailsModalProps {
  task: TaskExecution;
  isOpen: boolean;
  onClose: () => void;
  onRetry: () => void;
}
```

**Sections:**
1. **Metadata**
   - Task type, repository, status
   - Start time, duration
   - Agent version

2. **Execution Summary**
   - Key metrics
   - Resources used
   - Results summary

3. **Full Log Output**
   - Complete execution log
   - Scrollable container
   - Syntax-like formatting

**Accessibility:**
- Focus trap within modal
- Keyboard close (Escape)
- ARIA modal role
- Screen reader friendly

---

### Component: SearchBar (Reusable)

**Purpose:** Generic search input with debouncing

**Props:**
```typescript
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  debounceMs?: number;
}
```

**Features:**
- Configurable debounce delay
- Clear button on focus
- Accessibility labels
- Icon support

---

## Data Flow Architecture

### Unidirectional Data Flow (Redux-inspired)

```
User Interaction
        │
        ▼
Event Handler
        │
        ▼
State Update (useState)
        │
        ▼
Component Re-render
        │
        ▼
Updated UI
```

### Example: Task Execution Flow

```
User clicks "Run Agent Task"
        │
        ▼
onRunTask() triggered in App
        │
        ▼
Create AgentTask object
        │
        ▼
Set to state: setExecutingTask(task)
        │
        ▼
AgentExecutionPanel mounts with task
        │
        ▼
useAgentExecution hook starts simulation
        │
        ▼
Logs stream via setInterval
        │
        ▼
Component updates UI with new logs
        │
        ▼
Task completes
        │
        ▼
onTaskComplete() callback to App
        │
        ▼
Update task history
        │
        ▼
Show success message
```

---

## Service Layer

### mockData.ts

**Purpose:** Provide consistent mock data for entire application

**Exports:**
```typescript
// Repository data
const MOCK_REPOSITORIES: Repository[]

// Agent tasks definition
const AGENT_TASK_TYPES: AgentTaskDefinition[]

// Sample log messages for each task type
const MOCK_LOG_TEMPLATES: Record<string, string[]>

// Utility functions
function getRandomRepository(): Repository
function getRandomTask(): AgentTaskDefinition
function generateMockLogs(taskType: string, count: number): LogEntry[]
```

**Repository Mock Structure:**
```typescript
{
  id: 'frontend',
  name: 'Frontend Application',
  url: 'https://github.com/example/frontend',
  description: 'React + TypeScript web application',
  language: 'TypeScript',
  stars: 2400,
  forks: 345,
  issues: 42,
  pullRequests: 8,
  lastUpdated: '2024-05-01',
  contributors: 12,
  size: '245MB',
  technologies: ['React', 'TypeScript', 'Vite', 'Jest'],
  defaultBranch: 'main'
}
```

---

### agentService.ts

**Purpose:** Simulate agent execution behavior

**Key Functions:**

```typescript
// Start simulated agent execution
async function executeAgentTask(
  task: AgentTask,
  onLog: (log: LogEntry) => void,
  onStatusChange: (status: TaskStatus) => void
): Promise<TaskResult>

// Generate realistic log entries
function generateLogEntry(
  type: LogType,
  taskType: string,
  index: number
): LogEntry

// Simulate task completion with success/failure
function simulateTaskCompletion(
  taskType: string
): { success: boolean; duration: number }
```

**Execution Simulation:**
1. Start with "pending" status
2. Change to "running" after 100ms
3. Generate logs every 300-500ms
4. Simulate 2-8 second execution
5. End with success (80% chance) or failure (20% chance)
6. Update status and emit completion event

---

### useAgentExecution.ts Hook

**Purpose:** Encapsulate agent execution logic in React hook

**Returns:**
```typescript
interface UseAgentExecutionReturn {
  status: TaskStatus; // 'pending' | 'running' | 'success' | 'failure'
  logs: LogEntry[];
  progress: number; // 0-100
  elapsedTime: number; // seconds
  isRunning: boolean;
  error: string | null;
  retry: () => void;
}
```

**Implementation:**
```typescript
function useAgentExecution(task: AgentTask) {
  const [status, setStatus] = useState<TaskStatus>('pending');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [progress, setProgress] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    if (!task) return;

    // Start execution
    executeAgentTask(task, (log) => {
      setLogs(prev => [...prev, log]);
      updateProgress(log);
    }, (status) => {
      setStatus(status);
    });

    // Timer for elapsed time
    const interval = setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [task]);

  return { status, logs, progress, elapsedTime, ... };
}
```

---

## Type Definitions

### Core Types

```typescript
// Repository information
interface Repository {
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

// Agent task definition
interface AgentTaskDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  estimatedDuration: number;
  category: 'code' | 'quality' | 'security' | 'docs';
}

// Active agent task execution
interface AgentTask {
  id: string;
  repositoryId: string;
  taskType: AgentTaskDefinition;
  startedAt: number;
  status: TaskStatus;
  logs: LogEntry[];
}

// Task execution result
interface TaskExecution {
  id: string;
  repositoryId: string;
  taskType: string;
  status: 'success' | 'failure';
  startTime: number;
  endTime: number;
  logs: LogEntry[];
  result?: TaskResult;
}

// Log entry
interface LogEntry {
  id: string;
  timestamp: number;
  type: 'info' | 'success' | 'error' | 'warning';
  message: string;
}

// Task status
type TaskStatus = 'pending' | 'running' | 'success' | 'failure';
```

---

## State Management Pattern

### Local Component State
Used for:
- UI state (search input, modal open/close)
- Component-specific filters
- Temporary form values

### App-Level State
Used for:
- Global repository list
- Selected repository
- Current executing task
- Task history

**Pattern:** React Hooks (useState + Context for future scaling)

**Future Scaling:** Consider Redux or Zustand when:
- State tree becomes deeply nested
- Multiple components need same state
- Time-travel debugging needed

---

## Performance Optimizations

### Current Optimizations

1. **Memoization**
   ```typescript
   const MemoizedList = React.memo(RepositoryList);
   ```

2. **Debouncing Search**
   - 300ms delay before filtering
   - Reduces unnecessary re-renders

3. **Lazy Log Rendering**
   - Only render visible logs (100 latest)
   - Virtual scroll for large lists (future)

4. **Key Props**
   - Unique keys for list items
   - Prevents re-rendering wrong items

### Future Optimizations

1. **Code Splitting**
   - Lazy load modal components
   - Split services into separate chunks

2. **Image Optimization**
   - Use WebP with fallbacks
   - Lazy load avatars

3. **Bundle Analysis**
   - Identify large dependencies
   - Tree-shake unused code

---

## Error Handling

### Component Error Boundaries
```typescript
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    logErrorToService(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

### Service Error Handling
```typescript
try {
  await executeAgentTask(task);
} catch (error) {
  setError(`Task failed: ${error.message}`);
  logError(error);
}
```

### User-Facing Errors
- Clear error messages
- Actionable recovery steps
- Retry button for transient failures

---

## Build & Deployment Architecture

### Build Process (Vite)

```
Source Files (src/)
        │
        ▼
TypeScript Compilation
        │
        ▼
React JSX Transform
        │
        ▼
Module Bundling
        │
        ▼
Code Splitting
        │
        ▼
Minification
        │
        ▼
Output (dist/)
```

### Output Structure
```
dist/
├── index.html        (HTML template)
├── assets/
│   ├── index-abc123.js   (Main bundle)
│   ├── vendor-def456.js  (Dependencies)
│   └── main-ghi789.css   (Styles)
└── favicon.ico
```

---

## Future Architecture Enhancements

### 1. Backend Integration
```
React App ←→ REST API ←→ Database
                ↓
         GitHub API integration
```

### 2. Real-time Updates
```
React App ←→ WebSocket ←→ Backend
                ↓
         Real agent execution
```

### 3. State Management Upgrade
```
React Components ↓
                 ↓
        Redux Store / Zustand
                 ↓
        Services Layer
                 ↓
        API & Database
```

### 4. Internationalization (i18n)
```
Components use i18n hooks
        │
        ▼
Translation files (JSON)
        │
        ▼
Runtime locale switching
```

---

## Testing Strategy

### Unit Tests
- Component rendering
- Hook logic
- Service functions
- Type safety

### Integration Tests
- Component interaction
- State flow
- Event handling

### E2E Tests (Future)
- Full user workflow
- Task execution
- Error scenarios

### Test Tools
- Vitest (unit testing)
- React Testing Library (components)
- Playwright (E2E)

---

## Security Considerations

### Current Implementation
- All data is mock/local only
- No backend calls
- No authentication needed
- No sensitive data exposed

### Future Security
- Implement OAuth for GitHub integration
- Secure token storage
- HTTPS only
- CORS policy
- Rate limiting
- Input validation
- XSS prevention
- CSRF tokens

---

## Monitoring & Analytics (Future)

### Key Metrics
- Task success rate
- Average execution time
- Most used features
- Error frequency

### Implementation
```typescript
// Track event
analytics.track('task_completed', {
  taskType: 'refactor',
  duration: 45,
  success: true
});
```

---

## Conclusion

The Agentic Developer Portal architecture is designed for clarity, maintainability, and scalability. The modular component structure, clean data flow, and separation of concerns make it easy to understand, test, and extend.

Key design principles:
- **Modularity** - Each component has single responsibility
- **Data Flow** - Unidirectional, easy to trace
- **Type Safety** - Full TypeScript coverage
- **Testability** - Easy to unit test components and services
- **Scalability** - Ready for backend integration and state upgrades
