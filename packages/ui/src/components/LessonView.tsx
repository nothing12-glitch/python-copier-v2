/** Lesson view component for Course feature */

import { useSignal } from '@preact/signals';
import { useEffect } from 'preact/hooks';
import { MonacoEditor, type MonacoEditorProps } from './MonacoEditor';

export interface Lesson {
  id: string;
  title: string;
  description: string;
  theory: string;
  examples: LessonExample[];
  exercises: LessonExercise[];
  order: number;
  completed?: boolean;
  locked?: boolean;
}

export interface LessonExample {
  title: string;
  code: string;
  explanation: string;
}

export interface LessonExercise {
  id: string;
  title: string;
  description: string;
  starterCode: string;
  solution: string;
  tests: ExerciseTest[];
}

export interface ExerciseTest {
  input: string;
  expectedOutput: string;
  name?: string;
}

interface LessonViewProps {
  lesson: Lesson;
  onComplete: (lessonId: string) => void;
  onRunExercise: (code: string, exerciseId: string) => Promise<ExerciseResult>;
  initialCode?: string;
  readOnly?: boolean;
}

interface ExerciseResult {
  passed: boolean;
  output: string;
  error?: string;
  tests: TestResult[];
}

interface TestResult {
  name: string;
  passed: boolean;
  input: string;
  expected: string;
  actual: string;
  error?: string;
}

export function LessonView({
  lesson,
  onComplete,
  onRunExercise,
  initialCode,
  readOnly = false,
}: LessonViewProps) {
  const activeTab = useSignal<'theory' | 'examples' | 'exercises'>('theory');
  const exerciseCode = useSignal(initialCode || lesson.exercises[0]?.starterCode || '');
  const currentExercise = useSignal(0);
  const exerciseResult = useSignal<ExerciseResult | null>(null);
  const running = useSignal(false);
  const showSolution = useSignal(false);

  const exercise = lesson.exercises[currentExercise.value];

  const handleRunExercise = async () => {
    if (!exercise || running.value) return;
    running.value = true;
    exerciseResult.value = null;
    try {
      const result = await onRunExercise(exerciseCode.value, exercise.id);
      exerciseResult.value = result;
      if (result.passed && lesson.exercises.length === 1) {
        onComplete(lesson.id);
      }
    } catch (err) {
      exerciseResult.value = {
        passed: false,
        output: '',
        error: err instanceof Error ? err.message : 'Помилка',
        tests: [],
      };
    } finally {
      running.value = false;
    }
  };

  const handleNextExercise = () => {
    if (currentExercise.value < lesson.exercises.length - 1) {
      currentExercise.value++;
      exerciseCode.value = lesson.exercises[currentExercise.value].starterCode;
      exerciseResult.value = null;
      showSolution.value = false;
    }
  };

  const handlePrevExercise = () => {
    if (currentExercise.value > 0) {
      currentExercise.value--;
      exerciseCode.value = lesson.exercises[currentExercise.value].starterCode;
      exerciseResult.value = null;
      showSolution.value = false;
    }
  };

  const handleShowSolution = () => {
    if (exercise) {
      exerciseCode.value = showSolution.value ? exercise.starterCode : exercise.solution;
      showSolution.value = !showSolution.value;
    }
  };

  return (
    <div class="lesson-view">
      <header class="lesson-header">
        <div class="lesson-info">
          <span class="lesson-number">{t('Урок')} {lesson.order}</span>
          <h1 class="lesson-title">{lesson.title}</h1>
          <p class="lesson-description">{lesson.description}</p>
        </div>
        <div class="lesson-progress">
          <div class="progress-ring" style={{ '--progress': `${(lesson.exercises.filter(e => e.id).length / lesson.exercises.length) * 100}%` }} />
          <span class="progress-text">{lesson.completed ? t('Виконано') : `${t('Вправ')}: ${currentExercise.value + 1}/${lesson.exercises.length}`}</span>
        </div>
      </header>

      <nav class="lesson-tabs" role="tablist">
        <button
          role="tab"
          class={`tab ${activeTab.value === 'theory' ? 'active' : ''}`}
          onClick={() => activeTab.value = 'theory'}
          aria-selected={activeTab.value === 'theory'}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#menu_book" /></svg>
          {t('Теорія')}
        </button>
        <button
          role="tab"
          class={`tab ${activeTab.value === 'examples' ? 'active' : ''}`}
          onClick={() => activeTab.value = 'examples'}
          aria-selected={activeTab.value === 'examples'}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#code" /></svg>
          {t('Приклади')}
        </button>
        <button
          role="tab"
          class={`tab ${activeTab.value === 'exercises' ? 'active' : ''}`}
          onClick={() => activeTab.value = 'exercises'}
          aria-selected={activeTab.value === 'exercises'}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#fitness_center" /></svg>
          {t('Вправи')}
        </button>
      </nav>

      <div class="lesson-content" role="tabpanel">
        {activeTab.value === 'theory' && (
          <div class="theory-content">
            <div class="markdown-body">{lesson.theory}</div>
          </div>
        )}

        {activeTab.value === 'examples' && (
          <div class="examples-content">
            {lesson.examples.map((example, index) => (
              <div class="example-card" key={index}>
                <div class="example-header">
                  <h3>{example.title}</h3>
                </div>
                <div class="example-explanation">{example.explanation}</div>
                <MonacoEditor
                  value={example.code}
                  onChange={() => {}}
                  language="python"
                  readOnly={true}
                  height="200px"
                  minimap={false}
                  fontSize={13}
                />
              </div>
            ))}
          </div>
        )}

        {activeTab.value === 'exercises' && exercise && (
          <div class="exercises-content">
            <div class="exercise-nav">
              <button
                class="btn btn-ghost btn-sm"
                onClick={handlePrevExercise}
                disabled={currentExercise.value === 0}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#chevron_left" /></svg>
                {t('Попередня')}
              </button>
              <span class="exercise-counter">
                {t('Вправа')} {currentExercise.value + 1} {t('з')} {lesson.exercises.length}
              </span>
              <button
                class="btn btn-ghost btn-sm"
                onClick={handleNextExercise}
                disabled={currentExercise.value === lesson.exercises.length - 1}
              >
                {t('Наступна')}
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#chevron_right" /></svg>
              </button>
            </div>

            <div class="exercise-card">
              <h3 class="exercise-title">{exercise.title}</h3>
              <p class="exercise-description">{exercise.description}</p>

              <div class="exercise-editor-wrapper">
                <MonacoEditor
                  value={exerciseCode.value}
                  onChange={(code) => exerciseCode.value = code}
                  language="python"
                  readOnly={readOnly}
                  height="300px"
                  minimap={false}
                  fontSize={14}
                  placeholder={t('Ваш код...')}
                />
              </div>

              <div class="exercise-actions">
                <button
                  class="btn btn-primary"
                  onClick={handleRunExercise}
                  disabled={running.value || readOnly}
                >
                  {running.value ? (
                    <>
                      <span class="spinner" /> {t('Перевірка...')}
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#play_arrow" /></svg>
                      {t('Перевірити')}
                    </>
                  )}
                </button>
                <button
                  class="btn btn-secondary"
                  onClick={handleShowSolution}
                  disabled={readOnly}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#{showSolution.value ? 'visibility_off' : 'visibility'}" /></svg>
                  {showSolution.value ? t('Приховати розв\'язання') : t('Показати розв\'язання')}
                </button>
                <button
                  class="btn btn-ghost"
                  onClick={() => exerciseCode.value = exercise.starterCode}
                  disabled={readOnly}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="/icons.svg#refresh" /></svg>
                  {t('Скинути')}
                </button>
              </div>

              {exerciseResult.value && (
                <div class={`exercise-result ${exerciseResult.value.passed ? 'success' : 'error'}`}>
                  <div class="result-header">
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                      <use href={`/icons.svg#${exerciseResult.value.passed ? 'check_circle' : 'cancel'}`} />
                    </svg>
                    <span>
                      {exerciseResult.value.passed
                        ? t('Вправа пройдена! 🎉')
                        : t('Є помилки, спробуйте ще раз')}
                    </span>
                  </div>
                  {exerciseResult.value.output && (
                    <pre class="result-output">{exerciseResult.value.output}</pre>
                  )}
                  {exerciseResult.value.error && (
                    <pre class="result-error">❌ {exerciseResult.value.error}</pre>
                  )}
                  {exerciseResult.value.tests.length > 0 && (
                    <div class="test-results">
                      {exerciseResult.value.tests.map((test, i) => (
                        <div key={i} class={`test-item ${test.passed ? 'passed' : 'failed'}`}>
                          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                            <use href={`/icons.svg#${test.passed ? 'check' : 'close'}`} />
                          </svg>
                          <span>{test.name || `Test ${i + 1}`}</span>
                          {!test.passed && (
                            <>
                              <span class="test-expected">Очікувалось: {test.expected}</span>
                              <span class="test-actual">Отримано: {test.actual}</span>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .lesson-view {
          display: flex;
          flex-direction: column;
          height: 100%;
          background: var(--color-bg-primary);
        }
        .lesson-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: var(--space-4);
          padding: var(--space-6);
          background: var(--color-bg-secondary);
          border-bottom: 1px solid var(--color-border);
        }
        .lesson-info {
          flex: 1;
        }
        .lesson-number {
          display: inline-block;
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--color-primary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: var(--space-2);
        }
        .lesson-title {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          margin: 0 0 var(--space-2);
        }
        .lesson-description {
          margin: 0;
          color: var(--color-text-secondary);
          line-height: var(--line-height-relaxed);
        }
        .lesson-progress {
          display: flex;
          align-items: center;
          gap: var(--space-3);
        }
        .progress-ring {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: conic-gradient(var(--color-primary) calc(var(--progress) * 1deg), var(--color-bg-tertiary) 0deg);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .progress-ring::before {
          content: '';
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--color-bg-secondary);
        }
        .progress-text {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
        }
        .lesson-tabs {
          display: flex;
          background: var(--color-bg-secondary);
          border-bottom: 1px solid var(--color-border);
        }
        .tab {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-4);
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--color-text-secondary);
          background: transparent;
          border: none;
          border-bottom: 2px solid transparent;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .tab:hover {
          color: var(--color-text-primary);
          background: var(--color-bg-tertiary);
        }
        .tab.active {
          color: var(--color-primary);
          border-bottom-color: var(--color-primary);
        }
        .lesson-content {
          flex: 1;
          padding: var(--space-6);
          overflow-y: auto;
        }
        .theory-content {
          max-width: 800px;
          margin: 0 auto;
        }
        .markdown-body {
          line-height: var(--line-height-relaxed);
        }
        .markdown-body h1,
        .markdown-body h2,
        .markdown-body h3 {
          margin-top: var(--space-6);
          margin-bottom: var(--space-3);
          color: var(--color-text-primary);
        }
        .markdown-body p {
          margin-bottom: var(--space-4);
          color: var(--color-text-secondary);
        }
        .markdown-body code {
          background: var(--color-bg-tertiary);
          padding: var(--space-1) var(--space-2);
          border-radius: var(--radius-sm);
          font-family: var(--font-family-mono);
          font-size: 0.9em;
        }
        .markdown-body pre {
          background: var(--color-bg-tertiary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          padding: var(--space-4);
          overflow-x: auto;
          margin: var(--space-4) 0;
        }
        .markdown-body pre code {
          background: transparent;
          padding: 0;
        }
        .markdown-body ul,
        .markdown-body ol {
          margin: var(--space-4) 0;
          padding-left: var(--space-6);
        }
        .markdown-body li {
          margin-bottom: var(--space-2);
        }
        .examples-content {
          display: flex;
          flex-direction: column;
          gap: var(--space-6);
          max-width: 900px;
          margin: 0 auto;
        }
        .example-card {
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .example-header {
          padding: var(--space-4);
          border-bottom: 1px solid var(--color-border);
          background: var(--color-bg-tertiary);
        }
        .example-header h3 {
          margin: 0;
          font-size: var(--font-size-lg);
        }
        .example-explanation {
          padding: var(--space-4);
          color: var(--color-text-secondary);
          line-height: var(--line-height-relaxed);
        }
        .exercises-content {
          max-width: 900px;
          margin: 0 auto;
        }
        .exercise-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: var(--space-4);
        }
        .exercise-counter {
          font-weight: 500;
          color: var(--color-text-secondary);
        }
        .exercise-card {
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
        }
        .exercise-title {
          font-size: var(--font-size-xl);
          margin: 0 0 var(--space-2);
        }
        .exercise-description {
          margin: 0 0 var(--space-6);
          color: var(--color-text-secondary);
          line-height: var(--line-height-relaxed);
        }
        .exercise-editor-wrapper {
          margin-bottom: var(--space-4);
        }
        .exercise-actions {
          display: flex;
          gap: var(--space-3);
          flex-wrap: wrap;
        }
        .exercise-result {
          margin-top: var(--space-4);
          padding: var(--space-4);
          border-radius: var(--radius-md);
        }
        .exercise-result.success {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid var(--color-success);
        }
        .exercise-result.error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid var(--color-error);
        }
        .result-header {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-weight: 600;
          margin-bottom: var(--space-3);
        }
        .exercise-result.success .result-header {
          color: var(--color-success);
        }
        .exercise-result.error .result-header {
          color: var(--color-error);
        }
        .result-output,
        .result-error {
          margin: 0;
          font-family: var(--font-family-mono);
          font-size: var(--font-size-sm);
          white-space: pre-wrap;
          word-break: break-word;
        }
        .result-error {
          color: var(--color-error);
        }
        .test-results {
          margin-top: var(--space-4);
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }
        .test-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-3);
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-sm);
          font-size: var(--font-size-sm);
        }
        .test-item.passed {
          color: var(--color-success);
        }
        .test-item.failed {
          color: var(--color-error);
        }
        .test-expected,
        .test-actual {
          margin-left: auto;
          font-family: var(--font-family-mono);
        }

        @media (max-width: 768px) {
          .lesson-header {
            flex-direction: column;
            align-items: stretch;
          }
          .exercise-actions {
            flex-direction: column;
          }
          .exercise-actions .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

// Need to import t from i18n
function t(key: string): string {
  return key; // Placeholder - will be replaced by useI18n in actual usage
}

export default LessonView;