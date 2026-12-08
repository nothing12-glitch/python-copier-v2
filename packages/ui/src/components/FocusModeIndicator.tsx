/** Focus mode indicator badge */

interface FocusModeIndicatorProps {
  visible: boolean;
  onClose: () => void;
  label?: string;
  shortcutLabel?: string;
}

export function FocusModeIndicator({ visible, onClose, label = 'Режим фокусу', shortcutLabel = 'Esc' }: FocusModeIndicatorProps) {
  if (!visible) return null;

  return (
    <div class="focus-indicator" role="status" aria-live="polite">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 1.1-.9 2-2 2H8c0-2.21 1.79-4 4-4z" fill="currentColor" />
      </svg>
      <span>{label}</span>
      <kbd>{shortcutLabel}</kbd>
      <button class="focus-close" onClick={onClose} aria-label="Вихід з режиму фокусу">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
      </button>

      <style jsx>{`
        .focus-indicator {
          position: fixed;
          bottom: var(--space-4);
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-2) var(--space-4);
          background: var(--color-primary);
          color: white;
          border-radius: var(--radius-full);
          font-size: var(--font-size-sm);
          font-weight: 500;
          box-shadow: var(--shadow-lg);
          z-index: 1000;
          animation: focus-in 0.3s ease;
        }
        @keyframes focus-in {
          from { opacity: 0; transform: translateX(-50%) translateY(20px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        .focus-indicator kbd {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 28px;
          height: 20px;
          padding: 0 var(--space-2);
          background: rgba(255,255,255,0.2);
          border-radius: var(--radius-sm);
          font-family: inherit;
          font-size: var(--font-size-xs);
          font-weight: 600;
        }
        .focus-close {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          background: transparent;
          border: none;
          color: white;
          cursor: pointer;
          border-radius: 50%;
          opacity: 0.8;
          transition: opacity 0.2s;
        }
        .focus-close:hover {
          opacity: 1;
          background: rgba(255,255,255,0.1);
        }
      `}</style>
    </div>
  );
}

export default FocusModeIndicator;