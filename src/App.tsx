/**
 * Main Application Component
 */

import React, { useEffect, useState, useCallback } from 'react';
import { Repository, AgentTask, TaskExecution } from './types/index';
import { MOCK_REPOSITORIES, getTaskTypeById, generateId } from './services/mockData';
import RepositoryList from './components/RepositoryList';
import RepositoryOverview from './components/RepositoryOverview';
import AgentExecutionPanel from './components/AgentExecutionPanel';
import TaskDetailsModal from './components/TaskDetailsModal';

function App() {
  const [repositories] = useState<Repository[]>(MOCK_REPOSITORIES);
  const [selectedRepository, setSelectedRepository] = useState<Repository | null>(null);
  const [executingTask, setExecutingTask] = useState<AgentTask | null>(null);
  const [taskHistory, setTaskHistory] = useState<TaskExecution[]>([]);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [lastTaskResult, setLastTaskResult] = useState<TaskExecution | null>(null);

  // Handle repository selection
  const handleSelectRepository = useCallback((repo: Repository) => {
    setSelectedRepository(repo);
    setExecutingTask(null);
  }, []);

  // Handle running a task
  const handleRunTask = useCallback(
    (taskTypeId: string) => {
      if (!selectedRepository) return;

      const taskType = getTaskTypeById(taskTypeId);
      if (!taskType) return;

      const newTask: AgentTask = {
        id: generateId(),
        repositoryId: selectedRepository.id,
        taskType,
        startedAt: Date.now(),
        status: 'pending',
        logs: [],
      };

      setExecutingTask(newTask);
    },
    [selectedRepository]
  );

  // Handle task completion
  const handleTaskComplete = useCallback((result: TaskExecution) => {
    setTaskHistory((prev) => [result, ...prev]);
    setLastTaskResult(result);
    setExecutingTask(null);
  }, []);

  // Handle retry
  const handleRetry = useCallback(() => {
    if (lastTaskResult && selectedRepository) {
      const taskType = getTaskTypeById(lastTaskResult.taskType);
      if (taskType) {
        const newTask: AgentTask = {
          id: generateId(),
          repositoryId: selectedRepository.id,
          taskType,
          startedAt: Date.now(),
          status: 'pending',
          logs: [],
        };

        setExecutingTask(newTask);
      }
    }
  }, [lastTaskResult, selectedRepository]);

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">🤖 Agentic Developer Portal</h1>
          <p className="app-subtitle">
            Trigger AI-powered automation and monitor agent execution in real-time
          </p>
        </div>
      </header>

      {/* Main Container */}
      <main className="app-main">
        <div className="container">
          {/* Sidebar */}
          <aside className="sidebar">
            <RepositoryList
              repositories={repositories}
              selectedRepo={selectedRepository}
              onSelectRepository={handleSelectRepository}
            />
          </aside>

          {/* Main Content */}
          <section className="main-content">
            {executingTask ? (
              <AgentExecutionPanel
                task={executingTask}
                onTaskComplete={handleTaskComplete}
                onShowDetails={() => setShowDetailsModal(true)}
              />
            ) : (
              <RepositoryOverview
                repository={selectedRepository}
                onRunTask={handleRunTask}
                isExecuting={!!executingTask}
              />
            )}
          </section>
        </div>
      </main>

      {/* Task Details Modal */}
      <TaskDetailsModal
        task={lastTaskResult}
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        onRetry={handleRetry}
      />

      {/* Footer */}
      <footer className="app-footer">
        <p>
          © 2024 Agentic Developer Portal | Built with React + TypeScript | Mock Data
        </p>
      </footer>
    </div>
  );
}

export default App;
