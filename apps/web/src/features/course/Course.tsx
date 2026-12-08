/** Course page - placeholder */

import { useSignal } from '@preact/signals';
import { useI18n } from '@python-copier/core';
import { rootStore } from '@python-copier/core';

export function Course() {
  const { t } = useI18n();

  return (
    <div class="course-page">
      <header class="page-header">
        <h1 class="page-title">{t('Курс Python')}</h1>
      </header>
      <div class="placeholder-content">
        <p>{t('Курс скоро буде доступний')}</p>
      </div>
      <style jsx>{`
        .course-page {
          display: flex;
          flex-direction: column;
          height: 100%;
          padding: var(--space-4);
        }
        .placeholder-content {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-text-tertiary);
        }
      `}</style>
    </div>
  );
}

export default Course;