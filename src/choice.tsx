import * as React from 'react';
import { useControllableState } from './internal';
import { moveFocus, useTabStop } from './internal/roving-focus';
import { composeRefs } from './slot';
import { cn } from './utils';

export interface CheckboxProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'> { checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (checked: boolean) => void; /** Sent with the form when checked and `name` is set. */ value?: string }
export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(({ checked, defaultChecked = false, onCheckedChange, className, onClick, disabled, type, children, name, form, value = 'on', ...props }, ref) => {
  const [resolved, setChecked] = useControllableState({ value: checked, defaultValue: defaultChecked, onChange: onCheckedChange });
  return <><button {...props} ref={ref} type={type ?? 'button'} role="checkbox" aria-checked={resolved} disabled={disabled} data-slot="checkbox" data-state={resolved ? 'checked' : 'unchecked'} className={cn('slr-checkbox', className)} onClick={(event) => { onClick?.(event); if (!event.defaultPrevented && !disabled) setChecked(!resolved); }}>{children ?? <span aria-hidden="true" className="slr-checkbox__indicator">✓</span>}</button>{name && <input type="checkbox" name={name} form={form} value={value} checked={resolved} disabled={disabled} readOnly hidden />}</>;
});
Checkbox.displayName = 'Checkbox';

type RadioGroupContextValue = { value: string; setValue: (value: string) => void; name?: string; disabled: boolean; tabStop: string | null; orientation: 'horizontal' | 'vertical'; loop: boolean };
const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null);
function useRadioGroup(name: string) { const value = React.useContext(RadioGroupContext); if (!value) throw new Error(`${name} must be rendered inside RadioGroup.`); return value; }

export interface RadioGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> { value?: string; defaultValue?: string; onValueChange?: (value: string) => void; name?: string; disabled?: boolean; orientation?: 'horizontal' | 'vertical'; loop?: boolean }
export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(({ value, defaultValue = '', onValueChange, name, disabled = false, orientation = 'vertical', loop = true, className, children, ...props }, ref) => {
  const [resolved, setValue] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const rootRef = React.useRef<HTMLDivElement>(null); const tabStop = useTabStop(rootRef, '[role="radio"]:not(:disabled)', resolved);
  const context = React.useMemo(() => ({ value: resolved, setValue, name, disabled, tabStop, orientation, loop }), [disabled, loop, name, orientation, resolved, setValue, tabStop]);
  return <RadioGroupContext.Provider value={context}><div {...props} ref={composeRefs(rootRef, ref)} role="radiogroup" aria-orientation={orientation} data-slot="radio-group" data-orientation={orientation} className={cn('slr-radio-group', className)}>{children}</div></RadioGroupContext.Provider>;
});
RadioGroup.displayName = 'RadioGroup';

export interface RadioGroupItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'> { value: string }
export const RadioGroupItem = React.forwardRef<HTMLButtonElement, RadioGroupItemProps>(({ value, disabled, className, onClick, onKeyDown, type, children, ...props }, ref) => {
  const context = useRadioGroup('RadioGroupItem'); const selected = context.value === value; const isDisabled = context.disabled || disabled;
  return <button {...props} ref={ref} type={type ?? 'button'} role="radio" aria-checked={selected} disabled={isDisabled} tabIndex={(context.tabStop === null ? selected || !context.value : context.tabStop === value) ? 0 : -1} data-value={value} data-slot="radio-group-item" data-state={selected ? 'checked' : 'unchecked'} className={cn('slr-radio', className)} onClick={(event) => { onClick?.(event); if (!event.defaultPrevented && !isDisabled) context.setValue(value); }} onKeyDown={(event) => {
    onKeyDown?.(event); if (event.defaultPrevented) return;
    // Like native radios, both arrow axes work whatever the layout.
    const rtl = window.getComputedStyle(event.currentTarget).direction === 'rtl'; const previousKeys = ['ArrowUp', rtl ? 'ArrowRight' : 'ArrowLeft'];
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const root = event.currentTarget.closest('[role="radiogroup"]'); const items = Array.from(root?.querySelectorAll<HTMLElement>('[role="radio"]:not(:disabled)') ?? []);
    const direction = event.key === 'Home' ? 'first' : event.key === 'End' ? 'last' : previousKeys.includes(event.key) ? 'previous' : 'next';
    event.preventDefault(); const next = moveFocus(items, event.currentTarget, { direction, loop: context.loop }); next?.focus(); next?.click();
  }}>{children ?? <span aria-hidden="true" className="slr-radio__indicator" />}{context.name && <input type="radio" name={context.name} value={value} checked={selected} disabled={isDisabled} readOnly hidden />}</button>;
});
RadioGroupItem.displayName = 'RadioGroupItem';
