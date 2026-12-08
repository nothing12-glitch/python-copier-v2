import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
/** Toast notification container */
import { useSignal } from '@preact/signals';
import { ui } from '@python-copier/core';
export function ToastContainer() {
    // Use a signal to track toasts for reactivity
    const toasts = useSignal(ui.value.toasts);
    const removeToast = (id) => {
        ui.value.removeToast(id);
    };
    const getIcon = (type) => {
        switch (type) {
            case 'success': return 'check_circle';
            case 'error': return 'error';
            case 'warning': return 'warning';
            default: return 'info';
        }
    };
    const getColorClass = (type) => {
        switch (type) {
            case 'success': return 'toast-success';
            case 'error': return 'toast-error';
            case 'warning': return 'toast-warning';
            default: return 'toast-info';
        }
    };
    return (_jsxs("div", { class: "toast-container", role: "region", "aria-label": "\u0421\u043F\u043E\u0432\u0456\u0449\u0435\u043D\u043D\u044F", "aria-live": "polite", children: [toasts.value.map((toast) => (_jsxs("div", { class: `toast ${getColorClass(toast.type)}`, role: "alert", children: [_jsx("div", { class: "toast-icon", children: _jsx("svg", { viewBox: "0 0 24 24", width: "24", height: "24", "aria-hidden": "true", children: _jsx("use", { href: `/icons.svg#${getIcon(toast.type)}` }) }) }), _jsxs("div", { class: "toast-content", children: [_jsx("div", { class: "toast-title", children: toast.title }), toast.message && _jsx("div", { class: "toast-message", children: toast.message })] }), toast.action && (_jsx("button", { class: "toast-action", onClick: () => { toast.action.handler(); removeToast(toast.id); }, children: toast.action.label })), _jsx("button", { class: "toast-close", onClick: () => removeToast(toast.id), "aria-label": "\u0417\u0430\u043A\u0440\u0438\u0442\u0438", children: _jsx("svg", { viewBox: "0 0 24 24", width: "18", height: "18", "aria-hidden": "true", children: _jsx("path", { d: "M18 6L6 18M6 6l12 12", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }) }) }), _jsx("div", { class: "toast-progress", style: { animationDuration: `${toast.duration || 5000}ms` } })] }, toast.id))), _jsx("style", { jsx: true, children: `
        .toast-container {
          position: fixed;
          bottom: var(--space-4);
          right: var(--space-4);
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          z-index: 1000;
          max-width: 400px;
          pointer-events: none;
        }
        .toast {
          display: flex;
          align-items: flex-start;
          gap: var(--space-3);
          padding: var(--space-3) var(--space-4);
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          pointer-events: auto;
          animation: toast-in 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        @keyframes toast-in {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        .toast-icon {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .toast-success .toast-icon { color: var(--color-success); }
        .toast-error .toast-icon { color: var(--color-error); }
        .toast-warning .toast-icon { color: var(--color-warning); }
        .toast-info .toast-icon { color: var(--color-primary); }
        .toast-content {
          flex: 1;
          min-width: 0;
        }
        .toast-title {
          font-weight: 500;
          font-size: var(--font-size-sm);
          color: var(--color-text-primary);
        }
        .toast-message {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          margin-top: var(--space-1);
        }
        .toast-action {
          flex-shrink: 0;
          padding: var(--space-1) var(--space-2);
          background: var(--color-primary);
          color: white;
          border: none;
          border-radius: var(--radius-md);
          font-size: var(--font-size-sm);
          font-weight: 500;
          cursor: pointer;
        }
        .toast-action:hover {
          background: var(--color-primary-dark);
        }
        .toast-close {
          flex-shrink: 0;
          padding: var(--space-1);
          background: transparent;
          border: none;
          color: var(--color-text-tertiary);
          cursor: pointer;
          border-radius: var(--radius-md);
        }
        .toast-close:hover {
          background: var(--color-bg-tertiary);
          color: var(--color-text-primary);
        }
        .toast-progress {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 3px;
          background: var(--color-primary);
          animation: toast-progress linear forwards;
        }
        @keyframes toast-progress {
          from { width: 100%; }
          to { width: 0%; }
        }
      ` })] }));
}
export default ToastContainer;
