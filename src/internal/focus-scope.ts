import { getFocusableElements } from '../internal';
import { isTopLayer, registerLayer, toastViewportSelector, trapsFocus } from './layer';

export interface FocusScopeOptions {
  initialFocus?: HTMLElement | null;
  finalFocus?: HTMLElement | null;
  fallbackFocus?: HTMLElement | null;
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  onDismiss?: () => void;
}

/** Activates modal keyboard focus behavior and returns a complete cleanup function. */
export function activateFocusScope(container: HTMLElement, options: FocusScopeOptions) {
  const previousFocus = document.activeElement as HTMLElement | null;
  const unregisterLayer = registerLayer(container);
  const focusInitial = () => {
    if (container.contains(document.activeElement)) return;
    (options.initialFocus ?? getFocusableElements(container)[0] ?? container).focus({ preventScroll: true });
  };
  const frame = window.requestAnimationFrame(focusInitial);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      // Already used by something inside, such as an open list.
      if (event.defaultPrevented || !isTopLayer(container)) return;
      options.onEscapeKeyDown?.(event);
      if (!event.defaultPrevented) options.onDismiss?.();
      return;
    }
    if (event.key !== 'Tab' || event.defaultPrevented || !trapsFocus(container)) return;
    const focusable = getFocusableElements(container);
    if (focusable.length === 0) {
      event.preventDefault();
      container.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else {
      // Some engines skip controls when tabbing (Safari with default settings skips buttons), so the
      // wrap-around above may never run. After the browser moves focus, pull it back if it escaped.
      const reverse = event.shiftKey;
      window.setTimeout(() => {
        if (!trapsFocus(container) || container.contains(document.activeElement)) return;
        const current = getFocusableElements(container);
        (reverse ? current[current.length - 1] : current[0] ?? container)?.focus({ preventScroll: true });
      }, 0);
    }
  };

  const handleFocusIn = (event: FocusEvent) => {
    const target = event.target as Element;
    if (!trapsFocus(container) || container.contains(target) || target.closest?.(toastViewportSelector)) return;
    focusInitial();
  };

  document.addEventListener('keydown', handleKeyDown);
  document.addEventListener('focusin', handleFocusIn);
  return () => {
    window.cancelAnimationFrame(frame);
    document.removeEventListener('keydown', handleKeyDown);
    document.removeEventListener('focusin', handleFocusIn);
    unregisterLayer();
    const target = options.finalFocus ?? options.fallbackFocus ?? previousFocus;
    target?.focus?.({ preventScroll: true });
  };
}
