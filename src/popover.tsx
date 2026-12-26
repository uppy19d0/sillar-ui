import * as React from 'react';
import { getFocusableElements, useControllableState, useIsomorphicLayoutEffect } from './internal';
import { activateDismissableLayer } from './internal/dismissable-layer';
import { Portal } from './internal/portal';
import { autoUpdatePosition, calculatePosition, type Align, type Side } from './internal/positioning';
import { Slot, composeRefs } from './slot';
import { cn } from './utils';

type PopoverContextValue = { open: boolean; setOpen: (open: boolean) => void; triggerRef: React.RefObject<HTMLElement | null>; openedByTriggerRef: React.RefObject<boolean>; triggerId: string; contentId: string };
const PopoverContext = React.createContext<PopoverContextValue | null>(null);
function usePopover(name: string) { const value = React.useContext(PopoverContext); if (!value) throw new Error(`${name} must be rendered inside Popover.`); return value; }

export interface PopoverProps { open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void; children: React.ReactNode }
export function Popover({ open, defaultOpen = false, onOpenChange, children }: PopoverProps) {
  const [resolved, setOpen] = useControllableState({ value: open, defaultValue: defaultOpen, onChange: onOpenChange });
  const triggerRef = React.useRef<HTMLElement>(null); const openedByTriggerRef = React.useRef(false); const triggerId = React.useId(); const contentId = React.useId();
  const context = React.useMemo(() => ({ open: resolved, setOpen, triggerRef, openedByTriggerRef, triggerId, contentId }), [contentId, resolved, setOpen, triggerId]);
  return <PopoverContext.Provider value={context}>{children}</PopoverContext.Provider>;
}

export interface PopoverTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { asChild?: boolean }
export const PopoverTrigger = React.forwardRef<HTMLButtonElement, PopoverTriggerProps>(({ asChild = false, onClick, type, ...props }, ref) => {
  const context = usePopover('PopoverTrigger'); const Component = asChild ? Slot : 'button';
  return <Component {...props} ref={composeRefs(ref as React.Ref<HTMLElement>, context.triggerRef)} id={props.id ?? context.triggerId} type={asChild ? undefined : type ?? 'button'} aria-haspopup="dialog" aria-expanded={context.open} aria-controls={context.open ? context.contentId : undefined} data-state={context.open ? 'open' : 'closed'} onClick={(event: React.MouseEvent<HTMLButtonElement>) => { onClick?.(event); if (event.defaultPrevented) return; context.openedByTriggerRef.current = !context.open; context.setOpen(!context.open); }} />;
});
PopoverTrigger.displayName = 'PopoverTrigger';

export interface PopoverContentProps extends React.HTMLAttributes<HTMLDivElement> { side?: Side; align?: Align; sideOffset?: number; collisionPadding?: number; portalContainer?: Element | DocumentFragment | null; onEscapeKeyDown?: (event: KeyboardEvent) => void }
export const PopoverContent = React.forwardRef<HTMLDivElement, PopoverContentProps>(({ side = 'bottom', align = 'center', sideOffset = 8, collisionPadding = 8, portalContainer, className, style, onEscapeKeyDown, onKeyDown, children, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, ...props }, forwardedRef) => {
  const context = usePopover('PopoverContent'); const contentRef = React.useRef<HTMLDivElement>(null); const [labelId, setLabelId] = React.useState<string>();
  const { open, setOpen, triggerRef, openedByTriggerRef } = context; const onEscapeKeyDownRef = React.useRef(onEscapeKeyDown); onEscapeKeyDownRef.current = onEscapeKeyDown;
  const [position, setPosition] = React.useState<{ side: Side; style: React.CSSProperties }>({ side, style: { visibility: 'hidden' } });
  useIsomorphicLayoutEffect(() => {
    if (!context.open) return; const trigger = context.triggerRef.current; const content = contentRef.current; if (!trigger || !content) return;
    setLabelId(trigger.id || undefined);
    const update = () => setPosition(calculatePosition(trigger.getBoundingClientRect(), { width: content.offsetWidth, height: content.offsetHeight }, { width: window.innerWidth, height: window.innerHeight }, { side, align, sideOffset, collisionPadding, direction: window.getComputedStyle(trigger).direction === 'rtl' ? 'rtl' : 'ltr' }));
    return autoUpdatePosition(trigger, content, update);
  }, [align, collisionPadding, context.open, context.triggerRef, side, sideOffset]);
  React.useEffect(() => {
    const content = contentRef.current; if (!open || !content) return;
    const deactivate = activateDismissableLayer(content, {
      branches: [triggerRef.current],
      onDismiss: () => setOpen(false),
      onEscapeKeyDown: (event) => { onEscapeKeyDownRef.current?.(event); if (event.defaultPrevented) return; event.preventDefault(); setOpen(false); triggerRef.current?.focus({ preventScroll: true }); },
    });
    // Focus enters only when the user opened it, never because the page rendered it open.
    const frame = openedByTriggerRef.current && !content.contains(document.activeElement)
      ? requestAnimationFrame(() => { if (!content.contains(document.activeElement)) (getFocusableElements(content)[0] ?? content).focus({ preventScroll: true }); })
      : 0;
    openedByTriggerRef.current = false;
    return () => { cancelAnimationFrame(frame); deactivate(); };
  }, [open, openedByTriggerRef, setOpen, triggerRef]);
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event); const content = event.currentTarget;
    if (event.defaultPrevented || event.key !== 'Tab' || !content.contains(event.target as Node)) return;
    const items = getFocusableElements(content); const edge = event.shiftKey ? items[0] : items.at(-1);
    if (items.length > 0 && document.activeElement !== edge && !(event.shiftKey && document.activeElement === content)) return;
    // Leaving the popover continues from its trigger, not from the end of the page where it is rendered.
    if (event.shiftKey) event.preventDefault();
    triggerRef.current?.focus({ preventScroll: true }); setOpen(false);
  };
  if (!context.open || typeof document === 'undefined') return null;
  return <Portal container={portalContainer}><div {...props} ref={composeRefs(contentRef, forwardedRef)} id={context.contentId} role="dialog" aria-label={ariaLabel} aria-labelledby={ariaLabelledBy ?? (ariaLabel ? undefined : labelId)} tabIndex={-1} onKeyDown={handleKeyDown} data-slot="popover-content" data-state="open" data-side={position.side} className={cn('slr-popover__content', className)} style={{ ...position.style, ...style }}>{children}</div></Portal>;
});
PopoverContent.displayName = 'PopoverContent';

export const PopoverClose = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(({ onClick, type, ...props }, ref) => { const context = usePopover('PopoverClose'); return <button {...props} ref={ref} type={type ?? 'button'} onClick={(event) => { onClick?.(event); if (!event.defaultPrevented) { context.setOpen(false); context.triggerRef.current?.focus(); } }} />; });
PopoverClose.displayName = 'PopoverClose';
