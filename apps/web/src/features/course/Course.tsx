/** Course page with lesson system */

import { useSignal, useComputed } from '@preact/signals';
import { useEffect } from 'preact/hooks';
import { useI18n, eventBus } from '@python-copier/core';
import { LessonView, type Lesson } from '@python-copier/ui';
import { pyodideManager } from '@python-copier/pyodide-bridge';
import courseData from './lessons.json';
const COURSE_LESSONS = courseData.lessons;

export function Course() {
  const { t } = useI18n();
  const selectedLessonId = useSignal<string | null>(null);
  const completedLessons = useSignal<Set<string>>(new Set());
  const sidebarOpen = useSignal(true);

  // Load completed lessons from store
  useEffect(() => {
    const stored = localStorage.getItem('completed_lessons');
    if (stored) {
      try {
        completedLessons.value = new Set(JSON.parse(stored));
      } catch {}
    }
  }, []);

  // Save completed lessons
  useEffect(() => {
    localStorage.setItem('completed_lessons', JSON.stringify([...completedLessons.value]));
  }, [completedLessons.value]);

  const selectedLesson = useComputed(() =>
    COURSE_LESSONS.find(l => l.id === selectedLessonId.value) || null
  );

  const handleCompleteLesson = (lessonId: string) => {
    completedLessons.value = new Set([...completedLessons.value, lessonId]);
    eventBus.emit('toast:show', {
      id: `toast-${Date.now()}`,
      type: 'success',
      title: t('Урок пройдено!'),
      message: t('Вітаємо! Ви завершили урок.'),
    });
  };

  const handleRunExercise = async (code: string, exerciseId: string): Promise<any> => {
    if (!pyodideManager.initialized) {
      await pyodideManager.init({ preload: ['micropip'] });
    }

    // Find the exercise to get its tests
    let exercise: any;
    for (const lesson of COURSE_LESSONS) {
      exercise = lesson.exercises.find((e: any) => e.id === exerciseId);
      if (exercise) break;
    }

    const result = await pyodideManager.runCode(code);

    const tests = exercise?.tests.map((test: any) => {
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

  const handleLessonClick = (lesson: Lesson) => {
    if (lesson.locked) return;
    selectedLessonId.value = lesson.id;
    if (window.innerWidth < 768) {
      sidebarOpen.value = false;
    }
  };

  const isCompleted = (lessonId: string) => completedLessons.value.has(lessonId);
  const isLocked = (lesson: Lesson, index: number) => {
    if (index === 0) return false;
    return !isCompleted(COURSE_LESSONS[index - 1].id);
  };

  return (
    <div class="course-page">
      <aside class={`course-sidebar ${sidebarOpen.value ? 'open' : ''}`}>
        <div class="sidebar-header">
          <h2>{t('Курс Python')}</h2>
          <button class="btn btn-ghost btn-sm" onClick={() => sidebarOpen.value = !sidebarOpen.value}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <use href="/icons.svg#{sidebarOpen.value ? 'chevron_left' : 'menu'}" />
            </svg>
          </button>
        </div>

        <div class="course-progress">
          <div class="progress-bar">
            <div class="progress-fill" style={{ width: `${(COURSE_LESSONS.filter(l => isCompleted(l.id)).length / COURSE_LESSONS.length) * 100}%` }} />
          </div>
          <span class="progress-text">
            {COURSE_LESSONS.filter(l => isCompleted(l.id)).length} {t('з')} {COURSE_LESSONS.length} {t('уроків пройдено')}
          </span>
        </div>

        <nav class="lesson-list" aria-label={t('Список уроків')}>
          {COURSE_LESSONS.map((lesson, index) => {
            const locked = isLocked(lesson, index);
            const completed = isCompleted(lesson.id);
            const active = selectedLessonId.value === lesson.id;

            return (
              <button
                key={lesson.id}
                class={`lesson-item ${completed ? 'completed' : ''} ${locked ? 'locked' : ''} ${active ? 'active' : ''}`}
                onClick={() => handleLessonClick(lesson)}
                disabled={locked}
                title={locked ? t('Виконайте попередній урок') : ''}
              >
                <span class="lesson-status">
                  {completed ? (
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#check_circle" /></svg>
                  ) : locked ? (
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#lock" /></svg>
                  ) : (
                    <span class="lesson-number">{lesson.order}</span>
                  )}
                </span>
                <span class="lesson-title">{lesson.title}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      <main class="course-main">
        {selectedLesson.value ? (
          <LessonView
            lesson={selectedLesson.value}
            onComplete={handleCompleteLesson}
            onRunExercise={handleRunExercise}
          />
        ) : (
          <div class="course-welcome">
            <div class="welcome-content">
              <svg viewBox="0 0 24 24" width="80" height="80" aria-hidden="true" class="welcome-icon">
                <use href="/icons.svg#menu_book" />
              </svg>
              <h1>{t('Ласкаво просимо до курсу Python!')}</h1>
              <p>{t('Оберіть урок з лівого меню, щоб почати навчання.')}</p>
              <div class="course-stats">
                <div class="stat">
                  <span class="stat-value">{COURSE_LESSONS.length}</span>
                  <span class="stat-label">{t('Уроків')}</span>
                </div>
                <div class="stat">
                  <span class="stat-value">{COURSE_LESSONS.reduce((sum, l) => sum + l.exercises.length, 0)}</span>
                  <span class="stat-label">{t('Вправ')}</span>
                </div>
                <div class="stat">
                  <span class="stat-value">{COURSE_LESSONS.filter(l => isCompleted(l.id)).length}</span>
                  <span class="stat-label">{t('Пройдено')}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <style jsx>{`
        .course-page {
          display: flex;
          height: 100%;
          background: var(--color-bg-primary);
        }
        .course-sidebar {
          width: 300px;
          min-width: 280px;
          max-width: 350px;
          background: var(--color-bg-secondary);
          border-right: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
          transition: width var(--transition-normal), min-width var(--transition-normal);
        }
        .course-sidebar.open {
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
        .course-progress {
          padding: var(--space-4);
          border-bottom: 1px solid var(--color-border);
        }
        .progress-bar {
          height: 6px;
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-full);
          overflow: hidden;
          margin-bottom: var(--space-2);
        }
        .progress-fill {
          height: 100%;
          background: var(--color-primary);
          border-radius: var(--radius-full);
          transition: width 0.3s ease;
        }
        .progress-text {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
        }
        .lesson-list {
          flex: 1;
          overflow-y: auto;
          padding: var(--space-2);
        }
        .lesson-item {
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
        .lesson-item:hover:not(:disabled) {
          background: var(--color-bg-tertiary);
        }
        .lesson-item:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .lesson-item.active {
          background: var(--color-primary-light);
          color: var(--color-primary);
        }
        .lesson-item.completed .lesson-title {
          text-decoration: line-through;
          color: var(--color-text-tertiary);
        }
        .lesson-status {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          flex-shrink: 0;
        }
        .lesson-number {
          font-weight: 600;
          font-size: var(--font-size-sm);
        }
        .lesson-title {
          flex: 1;
          white-space: normal;
          line-height: 1.4;
        }
        .course-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .course-welcome {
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
          color: var(--color-primary);
          opacity: 0.8;
          margin-bottom: var(--space-6);
        }
        .welcome-content h1 {
          font-size: var(--font-size-3xl);
          margin: 0 0 var(--space-4);
          line-height: 1.2;
        }
        .welcome-content p {
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
          margin: 0 0 var(--space-8);
        }
        .course-stats {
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
          .course-sidebar {
            position: fixed;
            left: 0;
            top: 0;
            bottom: 0;
            z-index: 100;
            transform: translateX(-100%);
            box-shadow: var(--shadow-xl);
          }
          .course-sidebar.open {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}

export default Course;