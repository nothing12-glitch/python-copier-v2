/** Tasks page with exercise system */

import { useSignal, useComputed } from '@preact/signals';
import { useEffect } from 'preact/hooks';
import { useI18n, eventBus } from '@python-copier/core';
import { LessonView, type Lesson, type LessonExercise, type ExerciseTest } from '@python-copier/ui';
import { pyodideManager } from '@python-copier/pyodide-bridge';
import tasksData from './tasks.json';

const TASK_LEVELS = tasksData.levels;

export function Tasks() {
  const { t } = useI18n();
  const selectedLevelId = useSignal<string>('basic');
  const selectedTaskId = useSignal<string | null>(null);
  const completedTasks = useSignal<Set<string>>(new Set());
  const sidebarOpen = useSignal(true);

  // Load completed tasks from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('completed_tasks');
    if (stored) {
      try {
        completedTasks.value = new Set(JSON.parse(stored));
      } catch {}
    }
  }, []);

  // Save completed tasks
  useEffect(() => {
    localStorage.setItem('completed_tasks', JSON.stringify([...completedTasks.value]));
  }, [completedTasks.value]);

  const selectedLevel = useComputed(() =>
    TASK_LEVELS.find(l => l.id === selectedLevelId.value) || TASK_LEVELS[0]
  );

  const selectedTask = useComputed(() =>
    selectedLevel.value.tasks.find(t => t.id === selectedTaskId.value) || null
  );

  const handleCompleteTask = (taskId: string) => {
    completedTasks.value = new Set([...completedTasks.value, taskId]);
    eventBus.emit('toast:show', {
      id: `toast-${Date.now()}`,
      type: 'success',
      title: t('Вправа пройдена!'),
      message: t('Вітаємо! Ви завершили цю вправу.'),
    });
  };

  const handleRunExercise = async (code: string, exerciseId: string): Promise<any> => {
    if (!pyodideManager.initialized) {
      await pyodideManager.init({ preload: ['micropip'] });
    }

    // Find the task to get its tests
    let task: any;
    for (const level of TASK_LEVELS) {
      task = level.tasks.find((t: any) => t.id === exerciseId);
      if (task) break;
    }

    const result = await pyodideManager.runCode(code);

    const tests = task?.tests.map((test: any) => {
      const passed = result.stdout.trim() === test.expectedOutput.trim();
      return {
        ...test,
        passed,
        actual: result.stdout.trim(),
      };
    }) || [];

    const allPassed = tests.length > 0 && tests.every((t: any) => t.passed);

    return {
      passed: allPassed,
      output: result.stdout,
      error: result.error,
      tests,
    };
  };

  const handleLevelClick = (levelId: string) => {
    selectedLevelId.value = levelId;
    selectedTaskId.value = null;
    if (window.innerWidth < 768) {
      sidebarOpen.value = false;
    }
  };

  const handleTaskClick = (task: any) => {
    selectedTaskId.value = task.id;
    if (window.innerWidth < 768) {
      sidebarOpen.value = false;
    }
  };

  const isCompleted = (taskId: string) => completedTasks.value.has(taskId);

  // Convert task to Lesson format for LessonView
  const taskToLesson = (task: any): Lesson => ({
    id: task.id,
    title: task.title,
    description: task.description,
    theory: '',
    examples: [],
    exercises: [{
      id: task.id,
      title: task.title,
      description: task.description,
      starterCode: task.starterCode,
      solution: task.solution,
      tests: task.tests,
    }],
    order: task.level,
    completed: isCompleted(task.id),
  });

  return (
    <div class="tasks-page">
      <aside class={`tasks-sidebar ${sidebarOpen.value ? 'open' : ''}`}>
        <div class="sidebar-header">
          <h2>{t('Вправи')}</h2>
          <button class="btn btn-ghost btn-sm" onClick={() => sidebarOpen.value = !sidebarOpen.value}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <use href="/icons.svg#{sidebarOpen.value ? 'chevron_left' : 'menu'}" />
            </svg>
          </button>
        </div>

        <nav class="level-tabs" role="tablist" aria-label={t('Рівні складності')}>
          {TASK_LEVELS.map((level) => (
            <button
              key={level.id}
              role="tab"
              class={`level-tab ${selectedLevelId.value === level.id ? 'active' : ''}`}
              onClick={() => handleLevelClick(level.id)}
              aria-selected={selectedLevelId.value === level.id}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><use href="/icons.svg#{level.icon}" /></svg>
              <span>{level.title}</span>
            </button>
          ))}
        </nav>

        <div class="level-description" style={{ borderColor: selectedLevel.value.color }}>
          <h3 style={{ color: selectedLevel.value.color }}>{selectedLevel.value.title}</h3>
          <p>{selectedLevel.value.description}</p>
        </div>

        <nav class="task-list" aria-label={t('Список вправ')}>
          {selectedLevel.value.tasks.map((task) => {
            const completed = isCompleted(task.id);
            const active = selectedTaskId.value === task.id;

            return (
              <button
                key={task.id}
                class={`task-item ${completed ? 'completed' : ''} ${active ? 'active' : ''}`}
                onClick={() => handleTaskClick(task)}
              >
                <span class="task-status">
                  {completed ? (
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#check_circle" /></svg>
                  ) : (
                    <span class="task-number">{task.level}</span>
                  )}
                </span>
                <span class="task-title">{task.title}</span>
              </button>
            );
          })}
        </nav>

        <div class="sidebar-footer">
          <div class="progress-summary">
            <span>{completedTasks.value.size} {t('з')} {TASK_LEVELS.reduce((sum, l) => sum + l.tasks.length, 0)} {t('вправ пройдено')}</span>
          </div>
        </div>
      </aside>

      <main class="tasks-main">
        {selectedTask.value ? (
          <LessonView
            lesson={taskToLesson(selectedTask.value)}
            onComplete={handleCompleteTask}
            onRunExercise={handleRunExercise}
          />
        ) : (
          <div class="tasks-welcome">
            <div class="welcome-content">
              <svg viewBox="0 0 24 24" width="80" height="80" aria-hidden="true" class="welcome-icon" style={{ color: selectedLevel.value.color }}>
                <use href="/icons.svg#fitness_center" />
              </svg>
              <h1>{t('Вправи за рівнем:')} {selectedLevel.value.title}</h1>
              <p>{t('Оберіть вправу з лівого меню, щоб почати практику.')}</p>
              <div class="level-stats">
                <div class="stat">
                  <span class="stat-value">{selectedLevel.value.tasks.length}</span>
                  <span class="stat-label">{t('Вправ')}</span>
                </div>
                <div class="stat">
                  <span class="stat-value">{selectedLevel.value.tasks.filter(t => isCompleted(t.id)).length}</span>
                  <span class="stat-label">{t('Пройдено')}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <style jsx>{`
        .tasks-page {
          display: flex;
          height: 100%;
          background: var(--color-bg-primary);
        }
        .tasks-sidebar {
          width: 300px;
          min-width: 280px;
          max-width: 350px;
          background: var(--color-bg-secondary);
          border-right: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
          transition: width var(--transition-normal), min-width var(--transition-normal);
        }
        .tasks-sidebar.open {
          width: 300px;
          min-width: 280px;
        }
        .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-4);
          border-bottom: 1px solid var(--color-border);
        }
        .sidebar-header h2 {
          margin: 0;
          font-size: var(--font-size-lg);
        }
        .level-tabs {
          display: flex;
          gap: var(--space-1);
          padding: var(--space-3);
          border-bottom: 1px solid var(--color-border);
        }
        .level-tab {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          flex: 1;
          padding: var(--space-2) var(--space-3);
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--color-text-secondary);
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .level-tab:hover {
          background: var(--color-bg-tertiary);
          color: var(--color-text-primary);
        }
        .level-tab.active {
          background: var(--color-primary-light);
          color: var(--color-primary);
        }
        .level-description {
          padding: var(--space-4);
          border-bottom: 1px solid var(--color-border);
          border-left: 3px solid;
        }
        .level-description h3 {
          margin: 0 0 var(--space-1);
          font-size: var(--font-size-md);
        }
        .level-description p {
          margin: 0;
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
        }
        .task-list {
          flex: 1;
          overflow-y: auto;
          padding: var(--space-2);
        }
        .task-item {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          width: 100%;
          padding: var(--space-3);
          text-align: left;
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          color: var(--color-text-primary);
          font-size: var(--font-size-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .task-item:hover {
          background: var(--color-bg-tertiary);
        }
        .task-item.active {
          background: var(--color-primary-light);
          color: var(--color-primary);
        }
        .task-item.completed .task-title {
          text-decoration: line-through;
          color: var(--color-text-tertiary);
        }
        .task-status {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          flex-shrink: 0;
        }
        .task-number {
          font-weight: 600;
          font-size: var(--font-size-sm);
        }
        .task-title {
          flex: 1;
          white-space: normal;
          line-height: 1.4;
        }
        .sidebar-footer {
          padding: var(--space-4);
          border-top: 1px solid var(--color-border);
        }
        .progress-summary {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
        }
        .tasks-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .tasks-welcome {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-8);
        }
        .welcome-content {
          text-align: center;
          max-width: 500px;
        }
        .welcome-icon {
          opacity: 0.8;
          margin-bottom: var(--space-6);
        }
        .welcome-content h1 {
          font-size: var(--font-size-2xl);
          margin: 0 0 var(--space-4);
          line-height: 1.3;
        }
        .welcome-content p {
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
          margin: 0 0 var(--space-8);
        }
        .level-stats {
          display: flex;
          justify-content: center;
          gap: var(--space-8);
        }
        .stat {
          text-align: center;
        }
        .stat-value {
          display: block;
          font-size: var(--font-size-3xl);
          font-weight: 700;
          color: var(--color-primary);
        }
        .stat-label {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
        }

        @media (max-width: 1024px) {
          .tasks-sidebar {
            position: fixed;
            left: 0;
            top: 0;
            bottom: 0;
            z-index: 100;
            transform: translateX(-100%);
            box-shadow: var(--shadow-xl);
          }
          .tasks-sidebar.open {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}

export default Tasks;