/**
 * Mock data and utilities for the Agentic Developer Portal
 */

import { Repository, AgentTaskDefinition, LogEntry } from '../types/index';

/**
 * Agent task type definitions
 */
export const AGENT_TASK_TYPES: AgentTaskDefinition[] = [
  {
    id: 'refactor',
    name: 'Code Refactoring',
    description: 'Analyze and suggest code improvements for better maintainability',
    icon: '♻️',
    estimatedDuration: 45,
    category: 'code',
  },
  {
    id: 'test',
    name: 'Test Generation',
    description: 'Auto-generate comprehensive test suites for your code',
    icon: '✅',
    estimatedDuration: 60,
    category: 'quality',
  },
  {
    id: 'dependency-scan',
    name: 'Dependency Scanning',
    description: 'Identify outdated dependencies and suggest updates',
    icon: '📦',
    estimatedDuration: 30,
    category: 'code',
  },
  {
    id: 'security',
    name: 'Security Analysis',
    description: 'Scan for vulnerabilities and security issues',
    icon: '🔒',
    estimatedDuration: 45,
    category: 'security',
  },
  {
    id: 'docs',
    name: 'Documentation',
    description: 'Auto-generate or update documentation',
    icon: '📚',
    estimatedDuration: 30,
    category: 'docs',
  },
  {
    id: 'pr',
    name: 'Create PR',
    description: 'Create a pull request with suggested improvements',
    icon: '🔀',
    estimatedDuration: 90,
    category: 'code',
  },
];

/**
 * Mock repositories
 */
export const MOCK_REPOSITORIES: Repository[] = [
  {
    id: 'frontend',
    name: 'Frontend Application',
    url: 'https://github.com/example/frontend',
    description: 'React + TypeScript web application with modern tooling',
    language: 'TypeScript',
    stars: 2400,
    forks: 345,
    issues: 42,
    pullRequests: 8,
    lastUpdated: '2024-05-01',
    contributors: 12,
    size: '245MB',
    technologies: ['React', 'TypeScript', 'Vite', 'Jest', 'CSS3'],
    defaultBranch: 'main',
  },
  {
    id: 'backend',
    name: 'Backend API',
    url: 'https://github.com/example/backend',
    description: 'Node.js Express server with REST API',
    language: 'JavaScript',
    stars: 1800,
    forks: 256,
    issues: 28,
    pullRequests: 5,
    lastUpdated: '2024-04-28',
    contributors: 8,
    size: '156MB',
    technologies: ['Node.js', 'Express', 'MongoDB', 'Docker'],
    defaultBranch: 'main',
  },
  {
    id: 'mobile',
    name: 'Mobile App',
    url: 'https://github.com/example/mobile',
    description: 'React Native cross-platform mobile application',
    language: 'TypeScript',
    stars: 1200,
    forks: 189,
    issues: 35,
    pullRequests: 12,
    lastUpdated: '2024-04-25',
    contributors: 6,
    size: '128MB',
    technologies: ['React Native', 'TypeScript', 'Redux', 'Firebase'],
    defaultBranch: 'develop',
  },
  {
    id: 'infra',
    name: 'Infrastructure',
    url: 'https://github.com/example/infra',
    description: 'Terraform and Kubernetes configuration',
    language: 'HCL',
    stars: 890,
    forks: 142,
    issues: 18,
    pullRequests: 3,
    lastUpdated: '2024-05-02',
    contributors: 5,
    size: '89MB',
    technologies: ['Terraform', 'Kubernetes', 'AWS', 'Docker'],
    defaultBranch: 'main',
  },
  {
    id: 'docs',
    name: 'Documentation',
    url: 'https://github.com/example/docs',
    description: 'Project documentation and guides',
    language: 'Markdown',
    stars: 456,
    forks: 78,
    issues: 12,
    pullRequests: 2,
    lastUpdated: '2024-04-30',
    contributors: 4,
    size: '45MB',
    technologies: ['Markdown', 'MkDocs', 'GitHub Pages'],
    defaultBranch: 'main',
  },
  {
    id: 'cli-tool',
    name: 'CLI Tool',
    url: 'https://github.com/example/cli-tool',
    description: 'Command-line utility for developers',
    language: 'TypeScript',
    stars: 1050,
    forks: 156,
    issues: 24,
    pullRequests: 6,
    lastUpdated: '2024-04-29',
    contributors: 7,
    size: '67MB',
    technologies: ['Node.js', 'TypeScript', 'Commander.js', 'Chalk'],
    defaultBranch: 'main',
  },
  {
    id: 'ui-library',
    name: 'UI Component Library',
    url: 'https://github.com/example/ui-library',
    description: 'Reusable React components library',
    language: 'TypeScript',
    stars: 3200,
    forks: 512,
    issues: 67,
    pullRequests: 15,
    lastUpdated: '2024-05-03',
    contributors: 14,
    size: '189MB',
    technologies: ['React', 'TypeScript', 'Storybook', 'Styled Components'],
    defaultBranch: 'main',
  },
  {
    id: 'data-pipeline',
    name: 'Data Pipeline',
    url: 'https://github.com/example/data-pipeline',
    description: 'ETL pipeline for data processing',
    language: 'Python',
    stars: 678,
    forks: 103,
    issues: 22,
    pullRequests: 4,
    lastUpdated: '2024-04-27',
    contributors: 5,
    size: '234MB',
    technologies: ['Python', 'Apache Spark', 'Airflow', 'PostgreSQL'],
    defaultBranch: 'main',
  },
  {
    id: 'mobile-backend',
    name: 'Mobile Backend',
    url: 'https://github.com/example/mobile-backend',
    description: 'Dedicated backend for mobile application',
    language: 'Kotlin',
    stars: 456,
    forks: 89,
    issues: 15,
    pullRequests: 3,
    lastUpdated: '2024-04-26',
    contributors: 4,
    size: '98MB',
    technologies: ['Kotlin', 'Spring Boot', 'PostgreSQL', 'Redis'],
    defaultBranch: 'main',
  },
  {
    id: 'analytics',
    name: 'Analytics Engine',
    url: 'https://github.com/example/analytics',
    description: 'Real-time analytics and reporting platform',
    language: 'Go',
    stars: 1500,
    forks: 234,
    issues: 31,
    pullRequests: 8,
    lastUpdated: '2024-05-01',
    contributors: 9,
    size: '145MB',
    technologies: ['Go', 'ClickHouse', 'Grafana', 'Kafka'],
    defaultBranch: 'main',
  },
  {
    id: 'testing-framework',
    name: 'Testing Framework',
    url: 'https://github.com/example/testing-framework',
    description: 'Custom testing framework and utilities',
    language: 'TypeScript',
    stars: 789,
    forks: 145,
    issues: 28,
    pullRequests: 7,
    lastUpdated: '2024-04-30',
    contributors: 6,
    size: '112MB',
    technologies: ['TypeScript', 'Jest', 'Playwright', 'Node.js'],
    defaultBranch: 'main',
  },
  {
    id: 'auth-service',
    name: 'Authentication Service',
    url: 'https://github.com/example/auth-service',
    description: 'OAuth and JWT authentication service',
    language: 'Rust',
    stars: 2100,
    forks: 378,
    issues: 45,
    pullRequests: 11,
    lastUpdated: '2024-05-02',
    contributors: 10,
    size: '234MB',
    technologies: ['Rust', 'Actix', 'JWT', 'PostgreSQL'],
    defaultBranch: 'main',
  },
];

/**
 * Mock log templates for different task types
 */
export const MOCK_LOG_TEMPLATES: Record<string, string[]> = {
  refactor: [
    '→ Initializing code analyzer...',
    '✓ Loaded project configuration',
    '→ Analyzing AST (Abstract Syntax Tree)...',
    '✓ Found 156 files to analyze',
    '→ Scanning for code patterns...',
    '✓ Identified 23 optimization opportunities',
    '→ Checking for performance issues...',
    '✓ Found 8 performance issues',
    '→ Analyzing naming conventions...',
    '✓ Found 12 naming inconsistencies',
    '→ Generating suggestions...',
    '✓ Generated 35 refactoring suggestions',
    '→ Creating refactored code...',
    '✓ Successfully generated refactored version',
    '→ Validating changes...',
    '✓ All validations passed',
    '✓ Refactoring complete - Ready for review',
  ],
  test: [
    '→ Initializing test generation...',
    '✓ Loaded test configuration',
    '→ Analyzing code structure...',
    '✓ Found 42 functions to test',
    '→ Detecting dependencies...',
    '✓ Found 18 external dependencies',
    '→ Generating test cases...',
    '✓ Generated 156 test cases',
    '→ Creating mocks...',
    '✓ Created 24 mock objects',
    '→ Writing test file...',
    '✓ Generated test.spec.tsx',
    '→ Running type check...',
    '✓ Type check passed',
    '→ Validating tests...',
    '✓ All tests are valid',
    '✓ Test generation complete - 156 tests created',
  ],
  'dependency-scan': [
    '→ Initializing dependency scanner...',
    '✓ Loaded package.json',
    '→ Fetching npm registry...',
    '✓ Connected to npm registry',
    '→ Scanning dependencies...',
    '✓ Found 48 dependencies',
    '→ Checking for updates...',
    '✓ Found 12 outdated packages',
    '→ Checking for security issues...',
    '✓ Found 2 security vulnerabilities',
    '→ Analyzing dependency tree...',
    '✓ Found 3 unused dependencies',
    '→ Generating update suggestions...',
    '✓ Generated upgrade plan',
    '→ Validating compatibility...',
    '✓ Checked 156 compatibility issues',
    '✓ Scan complete - Recommendations ready',
  ],
  security: [
    '→ Initializing security scanner...',
    '✓ Loaded security rules',
    '→ Scanning for XSS vulnerabilities...',
    '✓ Checked 89 potential XSS issues',
    '→ Scanning for SQL injection...',
    '✓ Checked 34 SQL queries',
    '→ Analyzing authentication...',
    '✓ Found 1 weak authentication issue',
    '→ Checking crypto implementations...',
    '✓ Validated 12 crypto operations',
    '→ Scanning for hardcoded secrets...',
    '✓ Found 0 hardcoded secrets',
    '→ Analyzing dependencies for CVEs...',
    '✓ Checked 156 dependencies',
    '→ Generating security report...',
    '✓ Found 3 issues to address',
    '✓ Security scan complete',
  ],
  docs: [
    '→ Initializing documentation generator...',
    '✓ Loaded project structure',
    '→ Analyzing code comments...',
    '✓ Found 234 documentation comments',
    '→ Extracting API documentation...',
    '✓ Found 56 API endpoints',
    '→ Generating TypeScript docs...',
    '✓ Documented 89 interfaces',
    '→ Creating examples...',
    '✓ Generated 34 code examples',
    '→ Building markdown files...',
    '✓ Generated 12 markdown files',
    '→ Creating table of contents...',
    '✓ Generated comprehensive TOC',
    '→ Validating links...',
    '✓ All links are valid',
    '✓ Documentation generation complete',
  ],
  pr: [
    '→ Initializing PR creation...',
    '✓ Analyzed changes',
    '→ Creating feature branch...',
    '✓ Created branch: agent/improvements-20240501',
    '→ Applying changes...',
    '✓ Applied 12 improvements',
    '→ Running tests...',
    '✓ All 156 tests passed',
    '→ Building project...',
    '✓ Build successful (2.3MB)',
    '→ Running linter...',
    '✓ No linting errors',
    '→ Generating PR description...',
    '✓ Created comprehensive description',
    '→ Creating pull request...',
    '✓ PR #1234 created successfully',
    '✓ PR creation complete - Review ready',
  ],
};

/**
 * Get a random repository from mock data
 */
export function getRandomRepository(): Repository {
  return MOCK_REPOSITORIES[
    Math.floor(Math.random() * MOCK_REPOSITORIES.length)
  ];
}

/**
 * Get a random task type
 */
export function getRandomTaskType(): AgentTaskDefinition {
  return AGENT_TASK_TYPES[
    Math.floor(Math.random() * AGENT_TASK_TYPES.length)
  ];
}

/**
 * Generate mock log entries for a specific task type
 */
export function generateMockLogs(
  taskType: string,
  count?: number
): LogEntry[] {
  const templates = MOCK_LOG_TEMPLATES[taskType] || MOCK_LOG_TEMPLATES.refactor;
  const targetCount = count || Math.floor(Math.random() * 5) + templates.length;

  const logs: LogEntry[] = [];
  let templateIndex = 0;

  for (let i = 0; i < targetCount; i++) {
    const message =
      templates[templateIndex % templates.length] || 'Processing...';
    const type = message.startsWith('✓')
      ? 'success'
      : message.startsWith('✕')
        ? 'error'
        : message.startsWith('→')
          ? 'info'
          : 'warning';

    logs.push({
      id: `log-${i}-${Date.now()}`,
      timestamp: Date.now() + i * 300,
      type,
      message,
    });

    templateIndex++;
  }

  return logs;
}

/**
 * Get mock repositories by language
 */
export function getRepositoriesByLanguage(language: string): Repository[] {
  return MOCK_REPOSITORIES.filter((repo) => repo.language === language);
}

/**
 * Search repositories by name or description
 */
export function searchRepositories(query: string): Repository[] {
  const lowerQuery = query.toLowerCase();
  return MOCK_REPOSITORIES.filter(
    (repo) =>
      repo.name.toLowerCase().includes(lowerQuery) ||
      repo.description.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Get unique languages from all repositories
 */
export function getAvailableLanguages(): string[] {
  const languages = new Set(MOCK_REPOSITORIES.map((repo) => repo.language));
  return Array.from(languages).sort();
}

/**
 * Get task type by ID
 */
export function getTaskTypeById(id: string): AgentTaskDefinition | undefined {
  return AGENT_TASK_TYPES.find((task) => task.id === id);
}

/**
 * Format a number to a more readable format
 */
export function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toString();
}

/**
 * Format time duration in seconds to a readable string
 */
export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes}m ${secs}s`;
}

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
