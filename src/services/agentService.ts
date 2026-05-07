/**
 * Agent execution simulation service
 */

import { AgentTask, LogEntry, TaskExecution, TaskResult } from '../types/index';
import {
  generateMockLogs,
  getTaskTypeById,
  formatDuration,
  generateId,
} from './mockData';

/**
 * Simulate agent task execution
 */
export async function executeAgentTask(
  task: AgentTask,
  onLog: (log: LogEntry) => void,
  onStatusChange: (status: 'pending' | 'running' | 'success' | 'failure') => void
): Promise<TaskExecution> {
  return new Promise((resolve) => {
    // Start with pending status
    onStatusChange('pending');

    // Simulate initial delay
    setTimeout(() => {
      onStatusChange('running');

      // Generate and stream logs
      const allLogs = generateMockLogs(task.taskType.id, 18);
      const duration = task.taskType.estimatedDuration;
      const logInterval = duration / allLogs.length;

      allLogs.forEach((log, index) => {
        setTimeout(
          () => {
            onLog(log);
          },
          logInterval * index * 100
        );
      });

      // Simulate task completion
      setTimeout(() => {
        // Random success (80% chance) or failure (20% chance)
        const success = Math.random() < 0.8;
        const finalStatus = success ? 'success' : 'failure';

        onStatusChange(finalStatus);

        // Create execution result
        const result: TaskExecution = {
          id: generateId(),
          repositoryId: task.repositoryId,
          taskType: task.taskType.name,
          status: success ? 'success' : 'failure',
          startTime: task.startedAt,
          endTime: Date.now(),
          logs: allLogs,
          result: generateTaskResult(task.taskType.id, success),
          error: success
            ? undefined
            : 'Task encountered an issue during execution',
        };

        resolve(result);
      }, duration * 100);
    }, 100);
  });
}

/**
 * Generate a task result based on task type
 */
function generateTaskResult(
  taskType: string,
  success: boolean
): TaskResult | undefined {
  if (!success) {
    return undefined;
  }

  const resultMap: Record<string, TaskResult> = {
    refactor: {
      summary: [
        '• Analyzed 156 files',
        '• Found 23 optimization opportunities',
        '• Applied 12 refactors',
        '• Generated 1 PR',
        '• Code coverage: 94%',
      ],
      metrics: {
        'Files Analyzed': '156',
        'Issues Found': '23',
        'Refactors Applied': '12',
        'Performance Improvement': '15%',
        'Complexity Reduction': '23%',
      },
      details:
        'Successfully refactored codebase with improved maintainability and performance',
    },
    test: {
      summary: [
        '• Generated 156 test cases',
        '• Created 24 mocks',
        '• Coverage: 94%',
        '• All tests passing',
        '• Execution time: 2.3s',
      ],
      metrics: {
        'Test Cases': '156',
        'Mocks Created': '24',
        'Code Coverage': '94%',
        'Tests Passing': '156',
        'Execution Time': '2.3s',
      },
      details: 'Test suite generated with comprehensive coverage',
    },
    'dependency-scan': {
      summary: [
        '• Scanned 48 dependencies',
        '• Found 12 outdated packages',
        '• Identified 2 security issues',
        '• 3 unused dependencies',
        '• Compatibility: 100%',
      ],
      metrics: {
        'Total Dependencies': '48',
        'Outdated Packages': '12',
        'Security Issues': '2',
        'Unused Dependencies': '3',
        'Compatibility Score': '100%',
      },
      details: 'Dependency scan complete with recommendations for updates',
    },
    security: {
      summary: [
        '• Checked 89 XSS vectors',
        '• Scanned 34 SQL queries',
        '• Validated 12 crypto ops',
        '• Found 3 issues',
        '• Overall Score: 87%',
      ],
      metrics: {
        'XSS Issues': '0',
        'SQL Injection Risk': '0',
        'Auth Issues': '1',
        'Total Issues': '3',
        'Security Score': '87%',
      },
      details: 'Security scan completed with actionable recommendations',
    },
    docs: {
      summary: [
        '• Documented 56 API endpoints',
        '• Created 12 markdown files',
        '• Generated 34 code examples',
        '• Found 89 interfaces',
        '• Completeness: 92%',
      ],
      metrics: {
        'API Endpoints': '56',
        'Documentation Files': '12',
        'Code Examples': '34',
        'Interfaces': '89',
        'Completeness': '92%',
      },
      details: 'Documentation generated and ready for publishing',
    },
    pr: {
      summary: [
        '• Applied 12 improvements',
        '• All 156 tests passed',
        '• Build successful (2.3MB)',
        '• 0 linting errors',
        '• PR #1234 created',
      ],
      metrics: {
        'Improvements Applied': '12',
        'Tests Passed': '156',
        'Build Size': '2.3MB',
        'Linting Errors': '0',
        'PR Number': '1234',
      },
      details: 'Pull request created successfully and ready for review',
    },
  };

  return resultMap[taskType] || resultMap.refactor;
}

/**
 * Generate a log entry for streaming
 */
export function generateLogEntry(
  type: 'info' | 'success' | 'error' | 'warning',
  message: string
): LogEntry {
  return {
    id: `log-${generateId()}`,
    timestamp: Date.now(),
    type,
    message,
  };
}

/**
 * Simulate task completion with timing
 */
export function simulateTaskCompletion(
  taskType: string
): { success: boolean; duration: number } {
  const success = Math.random() < 0.8;

  // Get estimated duration from task type
  const taskTypeObj = getTaskTypeById(taskType);
  const baseDuration = taskTypeObj?.estimatedDuration || 45;

  // Add some randomness (+/- 20%)
  const variance = baseDuration * 0.2;
  const duration =
    baseDuration + (Math.random() - 0.5) * 2 * variance;

  return {
    success,
    duration: Math.round(duration),
  };
}

/**
 * Format log output as string (for copying/exporting)
 */
export function formatLogsAsText(logs: LogEntry[]): string {
  return logs
    .map((log) => {
      const icon =
        log.type === 'success'
          ? '✓'
          : log.type === 'error'
            ? '✕'
            : log.type === 'warning'
              ? '⚠️'
              : '→';
      const time = new Date(log.timestamp).toLocaleTimeString();
      return `${time} ${icon} ${log.message}`;
    })
    .join('\n');
}
