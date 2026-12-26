import * as React from 'react';
import { useControllableState } from './internal';
import { moveFocus, useTabStop } from './internal/roving-focus';
import { composeRefs } from './slot';
import { cn } from './utils';

type TabsContextValue = {
  value: string;
  setValue: (value: string) => void;
  orientation: 'horizontal' | 'vertical';
  activationMode: 'automatic' | 'manual';
  loop: boolean;
  tabStop: string | null;
  baseId: string;
};

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabs(component: string) {
  const context = React.useContext(TabsContext);
  if (!context) throw new Error(`${component} must be rendered inside Tabs.`);
  return context;
}

function getTabId(baseId: string, value: string) {
  return `${baseId}-tab-${encodeURIComponent(value)}`;
}

function getPanelId(baseId: string, value: string) {
  return `${baseId}-panel-${encodeURIComponent(value)}`;
}

export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: 'horizontal' | 'vertical';
  activationMode?: 'automatic' | 'manual';
  loop?: boolean;
}

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({
    value,
    defaultValue,
    onValueChange,
    orientation = 'horizontal',
    activationMode = 'automatic',
    loop = true,
    className,
    children,
    ...props
  }, ref) => {
    const [resolvedValue, setValue] = useControllableState({
      value,
      defaultValue: defaultValue ?? '',
      onChange: onValueChange,
    });
    const baseId = React.useId();
    const rootRef = React.useRef<HTMLDivElement>(null);
    const tabStop = useTabStop(rootRef, '[role="tab"]:not(:disabled)', resolvedValue);
    const context = React.useMemo(() => ({
      value: resolvedValue,
      setValue,
      orientation,
      activationMode,
      loop,
      tabStop,
      baseId,
    }), [activationMode, baseId, loop, orientation, resolvedValue, setValue, tabStop]);

    return (
      <TabsContext.Provider value={context}>
        <div
          {...props}
          ref={composeRefs(rootRef, ref)}
          data-slot="tabs"
          data-orientation={orientation}
          className={cn('slr-tabs', className)}
        >
          {children}
        </div>
      </TabsContext.Provider>
    );
  },
);

Tabs.displayName = 'Tabs';

export const TabsList = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { orientation } = useTabs('TabsList');
    return (
      <div
        {...props}
        ref={ref}
        role="tablist"
        aria-orientation={orientation}
        data-slot="tabs-list"
        data-orientation={orientation}
        className={cn('slr-tabs__list', className)}
      />
    );
  },
);

TabsList.displayName = 'TabsList';

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ value, className, disabled, onClick, onFocus, onKeyDown, type, ...props }, ref) => {
    const context = useTabs('TabsTrigger');
    const selected = context.value === value;

    return (
      <button
        {...props}
        ref={ref}
        id={getTabId(context.baseId, value)}
        type={type ?? 'button'}
        role="tab"
        aria-selected={selected}
        aria-controls={getPanelId(context.baseId, value)}
        tabIndex={(context.tabStop === null ? selected || !context.value : context.tabStop === value) ? 0 : -1}
        data-value={value}
        disabled={disabled}
        data-slot="tabs-trigger"
        data-state={selected ? 'active' : 'inactive'}
        data-orientation={context.orientation}
        className={cn('slr-tabs__trigger', className)}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented && !disabled) context.setValue(value);
        }}
        onFocus={(event) => {
          onFocus?.(event);
          if (!event.defaultPrevented && !disabled && context.activationMode === 'automatic') {
            context.setValue(value);
          }
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented) return;

          if (context.activationMode === 'manual' && ['Enter', ' '].includes(event.key)) {
            event.preventDefault();
            context.setValue(value);
            return;
          }

          const isRtl = context.orientation === 'horizontal'
            && window.getComputedStyle(event.currentTarget).direction === 'rtl';
          const previousKey = context.orientation === 'horizontal'
            ? (isRtl ? 'ArrowRight' : 'ArrowLeft')
            : 'ArrowUp';
          const nextKey = context.orientation === 'horizontal'
            ? (isRtl ? 'ArrowLeft' : 'ArrowRight')
            : 'ArrowDown';
          if (![previousKey, nextKey, 'Home', 'End'].includes(event.key)) return;

          const list = event.currentTarget.closest<HTMLElement>('[role="tablist"]');
          const tabs = Array.from(list?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])') ?? []);
          event.preventDefault();
          const direction = event.key === 'Home'
            ? 'first'
            : event.key === 'End'
              ? 'last'
              : event.key === previousKey
                ? 'previous'
                : 'next';
          moveFocus(tabs, event.currentTarget, { direction, loop: context.loop })?.focus();
        }}
      />
    );
  },
);

TabsTrigger.displayName = 'TabsTrigger';

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ value, className, ...props }, ref) => {
    const context = useTabs('TabsContent');
    const selected = context.value === value;
    return (
      <div
        {...props}
        ref={ref}
        id={getPanelId(context.baseId, value)}
        role="tabpanel"
        aria-labelledby={getTabId(context.baseId, value)}
        tabIndex={0}
        hidden={!selected}
        data-slot="tabs-content"
        data-state={selected ? 'active' : 'inactive'}
        data-orientation={context.orientation}
        className={cn('slr-tabs__content', className)}
      />
    );
  },
);

TabsContent.displayName = 'TabsContent';
