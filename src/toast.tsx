import * as React from 'react';
import { useLocale } from './locale';
import { cn } from './utils';

export type ToastVariant = 'default' | 'success' | 'warning' | 'danger';
export interface ToastInput { id?: string; title: React.ReactNode; description?: React.ReactNode; variant?: ToastVariant; duration?: number; action?: React.ReactNode }
type ToastRecord = ToastInput & { id: string };
type ToastContextValue = { toasts: ToastRecord[]; toast: (input: ToastInput) => string; dismiss: (id: string) => void; pause: () => void; resume: () => void };
type Timer = { handle: number | null; remaining: number; startedAt: number };
const ToastContext = React.createContext<ToastContextValue | null>(null);
function useToastContext(name: string) { const value = React.useContext(ToastContext); if (!value) throw new Error(`${name} must be rendered inside ToastProvider.`); return value; }

export interface ToastProviderProps { children: React.ReactNode; duration?: number }
export function ToastProvider({ children, duration = 5000 }: ToastProviderProps) {
  const [toasts, setToasts] = React.useState<ToastRecord[]>([]);
  const timers = React.useRef(new Map<string, Timer>());
  const paused = React.useRef(false);

  const clear = React.useCallback((id: string) => {
    const handle = timers.current.get(id)?.handle;
    if (handle != null) window.clearTimeout(handle);
    timers.current.delete(id);
  }, []);
  const dismiss = React.useCallback((id: string) => {
    clear(id);
    setToasts((current) => current.filter((item) => item.id !== id));
  }, [clear]);
  const start = React.useCallback((id: string, remaining: number) => {
    timers.current.set(id, { remaining, startedAt: Date.now(), handle: paused.current ? null : window.setTimeout(() => dismiss(id), remaining) });
  }, [dismiss]);

  const toast = React.useCallback((input: ToastInput) => {
    const id = input.id ?? `slr-toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    // Updating a toast restarts its time: the previous timer must not close the new content.
    clear(id);
    setToasts((current) => [...current.filter((item) => item.id !== id), { ...input, id }]);
    const timeout = input.duration ?? duration;
    if (timeout > 0) start(id, timeout);
    return id;
  }, [clear, duration, start]);

  const pause = React.useCallback(() => {
    if (paused.current) return;
    paused.current = true;
    timers.current.forEach((timer) => {
      if (timer.handle === null) return;
      window.clearTimeout(timer.handle);
      timer.handle = null;
      timer.remaining = Math.max(0, timer.remaining - (Date.now() - timer.startedAt));
    });
  }, []);
  const resume = React.useCallback(() => {
    if (!paused.current) return;
    paused.current = false;
    // Leave at least a second to notice what comes next.
    [...timers.current].forEach(([id, timer]) => start(id, Math.max(1000, timer.remaining)));
  }, [start]);

  React.useEffect(() => {
    // Without toasts there is nothing left to hover: a new one must count its time.
    if (toasts.length === 0) paused.current = false;
  }, [toasts.length]);
  React.useEffect(() => () => { timers.current.forEach(({ handle }) => { if (handle !== null) window.clearTimeout(handle); }); }, []);

  const context = React.useMemo(() => ({ toasts, toast, dismiss, pause, resume }), [dismiss, pause, resume, toast, toasts]);
  return <ToastContext.Provider value={context}>{children}</ToastContext.Provider>;
}

export function useToast() { const { toast, dismiss } = useToastContext('useToast'); return { toast, dismiss }; }

export interface ToastViewportProps extends React.HTMLAttributes<HTMLDivElement> { closeLabel?: string }
/** Notifications wait while the pointer or keyboard focus is on them (WCAG 2.2.1). */
export const ToastViewport = React.forwardRef<HTMLDivElement, ToastViewportProps>(({ className, closeLabel, onPointerEnter, onPointerLeave, onFocus, onBlur, ...props }, ref) => {
  const { toasts, dismiss, pause, resume } = useToastContext('ToastViewport');
  const { messages } = useLocale();
  return (
    <div
      {...props}
      ref={ref}
      data-slot="toast-viewport"
      className={cn('slr-toast-viewport', className)}
      onPointerEnter={(event) => { onPointerEnter?.(event); pause(); }}
      onPointerLeave={(event) => { onPointerLeave?.(event); if (!event.currentTarget.contains(document.activeElement)) resume(); }}
      onFocus={(event) => { onFocus?.(event); pause(); }}
      onBlur={(event) => { onBlur?.(event); if (!event.currentTarget.contains(event.relatedTarget)) resume(); }}
    >
      {toasts.map((item) => (
        <div key={item.id} role={item.variant === 'danger' ? 'alert' : 'status'} aria-atomic="true" data-slot="toast" data-variant={item.variant ?? 'default'} className="slr-toast">
          <div className="slr-toast__body">
            <div className="slr-toast__title">{item.title}</div>
            {item.description && <div className="slr-toast__description">{item.description}</div>}
          </div>
          {item.action}
          <button type="button" aria-label={closeLabel ?? messages.dismissNotification} className="slr-toast__close" onClick={() => dismiss(item.id)}>×</button>
        </div>
      ))}
    </div>
  );
});
ToastViewport.displayName = 'ToastViewport';
