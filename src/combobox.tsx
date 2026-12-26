import * as React from 'react';
import { useControllableState } from './internal';
import { useLocale } from './locale';
import { cn } from './utils';

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
  keywords?: string[];
  group?: string;
}

export interface ComboboxFilterContext {
  query: string;
  normalizedQuery: string;
}

export interface ComboboxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  options: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  inputValue?: string;
  defaultInputValue?: string;
  onInputValueChange?: (value: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  filter?: (option: ComboboxOption, context: ComboboxFilterContext) => boolean;
  onCreateOption?: (value: string) => void;
  placeholder?: string;
  emptyMessage?: string;
  loadingMessage?: string;
  createMessage?: (value: string) => string;
  loading?: boolean;
  loop?: boolean;
  name?: string;
  form?: string;
  required?: boolean;
  disabled?: boolean;
  inputProps?: Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'role' | 'name' | 'disabled' | 'required' | 'form'>;
}

/** Ignores case and accents: `telefono` finds `Teléfono`. */
const fold = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase();

function defaultFilter(option: ComboboxOption, { normalizedQuery }: ComboboxFilterContext) {
  const needle = fold(normalizedQuery);
  return [option.label, option.value, ...(option.keywords ?? [])].some((entry) => fold(entry).includes(needle));
}

function nextEnabledIndex(options: ComboboxOption[], current: number, direction: 1 | -1, loop: boolean) {
  if (!options.some((option) => !option.disabled)) return -1;
  let index = current;
  for (let step = 0; step < options.length; step += 1) {
    index += direction;
    if (loop) index = (index + options.length) % options.length;
    if (!loop && (index < 0 || index >= options.length)) return current;
    if (!options[index]?.disabled) return index;
  }
  return current;
}

function edgeEnabledIndex(options: ComboboxOption[], edge: 'first' | 'last') {
  if (edge === 'first') return options.findIndex((option) => !option.disabled);
  for (let index = options.length - 1; index >= 0; index -= 1) if (!options[index].disabled) return index;
  return -1;
}

export const Combobox = React.forwardRef<HTMLDivElement, ComboboxProps>(({
  options,
  value,
  defaultValue = '',
  onValueChange,
  inputValue,
  defaultInputValue = '',
  onInputValueChange,
  open,
  defaultOpen = false,
  onOpenChange,
  filter = defaultFilter,
  onCreateOption,
  placeholder: placeholderProp,
  emptyMessage: emptyProp,
  loadingMessage: loadingProp,
  createMessage: createProp,
  loading = false,
  loop = true,
  name,
  form,
  required = false,
  disabled = false,
  inputProps,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...props
}, ref) => {
  const { messages } = useLocale();
  const placeholder = placeholderProp ?? messages.searchOptions;
  const emptyMessage = emptyProp ?? messages.noOptions;
  const loadingMessage = loadingProp ?? messages.loadingOptions;
  const createMessage = createProp ?? messages.createOption;
  const [selected, setSelected] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const initialLabel = options.find((option) => option.value === selected)?.label ?? defaultInputValue;
  const [query, setQuery] = useControllableState({ value: inputValue, defaultValue: initialLabel, onChange: onInputValueChange });
  const [resolvedOpen, setOpen] = useControllableState({ value: open, defaultValue: defaultOpen, onChange: onOpenChange });
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const listboxId = React.useId();
  const statusId = React.useId();
  const listRef = React.useRef<HTMLDivElement>(null);
  const trimmedQuery = query.trim();
  const canCreate = Boolean(onCreateOption && trimmedQuery && !loading && !options.some((option) => option.label.toLocaleLowerCase() === trimmedQuery.toLocaleLowerCase()));

  const filtered = React.useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery || options.some((option) => option.value === selected && option.label === query)) return options;
    return options.filter((option) => filter(option, { query, normalizedQuery }));
  }, [filter, options, query, selected]);

  // "Create" is the last stop of the arrow keys.
  const items = React.useMemo(() => (canCreate ? [...filtered, { value: '', label: trimmedQuery }] : filtered), [canCreate, filtered, trimmedQuery]);

  React.useEffect(() => {
    setActiveIndex((current) => {
      if (current >= 0 && current < items.length && !items[current].disabled) return current;
      const selectedIndex = items.findIndex((option) => option.value === selected && !option.disabled);
      return selectedIndex >= 0 && selected ? selectedIndex : edgeEnabledIndex(items, 'first');
    });
  }, [items, selected]);

  React.useEffect(() => {
    // The list is the offset parent of its options, so this never scrolls the page.
    const list = listRef.current;
    const option = resolvedOpen ? list?.querySelector<HTMLElement>('[data-active]') : null;
    if (!list || !option) return;
    list.scrollTop = Math.min(option.offsetTop, Math.max(list.scrollTop, option.offsetTop + option.offsetHeight - list.clientHeight));
  }, [activeIndex, items, resolvedOpen]);

  // Text follows the selection, not the other way round: only a new selection (or its label) rewrites what is typed.
  const selectedLabel = options.find((option) => option.value === selected)?.label;
  const syncedRef = React.useRef({ value: selected, label: selectedLabel });
  React.useEffect(() => {
    const synced = syncedRef.current;
    const changed = synced.value !== selected;
    if (selectedLabel === undefined && (selected || !changed)) return;
    if (!changed && synced.label === selectedLabel) return;
    syncedRef.current = { value: selected, label: selectedLabel };
    if (inputValue === undefined) setQuery(selectedLabel ?? '');
  }, [inputValue, selected, selectedLabel, setQuery]);

  /** Closing without choosing brings back the text of what is really selected. */
  const close = () => {
    setOpen(false);
    const { value: syncedValue, label } = syncedRef.current;
    if (inputValue === undefined && selected && syncedValue === selected && label !== undefined && query.trim()) setQuery(label);
  };
  const create = () => {
    onCreateOption?.(trimmedQuery);
    setOpen(false);
  };

  const choose = React.useCallback((option: ComboboxOption) => {
    if (option.disabled) return;
    setSelected(option.value);
    setQuery(option.label);
    setOpen(false);
  }, [setOpen, setQuery, setSelected]);

  const describedBy = [inputProps?.['aria-describedby'], statusId].filter(Boolean).join(' ') || undefined;

  return <div {...props} ref={ref} data-slot="combobox" data-state={resolvedOpen ? 'open' : 'closed'} className={cn('slr-combobox', className)}>
    <input
      {...inputProps}
      role="combobox"
      aria-label={inputProps?.['aria-label'] ?? ariaLabel}
      aria-labelledby={inputProps?.['aria-labelledby'] ?? ariaLabelledBy}
      aria-describedby={describedBy}
      aria-autocomplete="list"
      aria-controls={listboxId}
      aria-expanded={resolvedOpen}
      aria-activedescendant={resolvedOpen && activeIndex >= 0 ? `${listboxId}-${activeIndex}` : undefined}
      aria-busy={loading || undefined}
      disabled={disabled}
      required={required}
      value={query}
      placeholder={placeholder}
      className={cn('slr-field slr-input slr-combobox__input', inputProps?.className)}
      onFocus={(event) => { inputProps?.onFocus?.(event); if (!event.defaultPrevented) setOpen(true); }}
      onBlur={(event) => { inputProps?.onBlur?.(event); if (!event.defaultPrevented && !event.currentTarget.parentElement?.contains(event.relatedTarget)) close(); }}
      onClick={(event) => { inputProps?.onClick?.(event); if (!event.defaultPrevented) setOpen(true); }}
      onChange={(event) => { setQuery(event.target.value); setActiveIndex(-1); if (!event.target.value) setSelected(''); setOpen(true); }}
      onKeyDown={(event) => {
        inputProps?.onKeyDown?.(event);
        // While composing Chinese or Japanese, these keys belong to the input method.
        if (event.defaultPrevented || event.nativeEvent.isComposing) return;
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          setOpen(true);
          setActiveIndex((index) => nextEnabledIndex(items, index, event.key === 'ArrowDown' ? 1 : -1, loop));
        } else if ((event.key === 'Home' || event.key === 'End') && resolvedOpen) {
          event.preventDefault();
          setActiveIndex(edgeEnabledIndex(items, event.key === 'Home' ? 'first' : 'last'));
        } else if (event.key === 'Enter' && resolvedOpen) {
          if (filtered[activeIndex] && !filtered[activeIndex].disabled) {
            event.preventDefault();
            choose(filtered[activeIndex]);
          } else if (canCreate) {
            event.preventDefault();
            create();
          }
        } else if (event.key === 'Escape') {
          if (resolvedOpen) event.preventDefault();
          close();
        }
      }}
    />
    <span id={statusId} className="slr-visually-hidden" role="status" aria-live="polite">{loading ? loadingMessage : messages.optionsAvailable(filtered.length)}</span>
    {resolvedOpen && <div ref={listRef} id={listboxId} role="listbox" aria-busy={loading || undefined} data-slot="combobox-content" className="slr-combobox__content">
      {loading
        ? <div role="presentation" className="slr-combobox__empty">{loadingMessage}</div>
        : filtered.length === 0 && !canCreate
          ? <div role="presentation" className="slr-combobox__empty">{emptyMessage}</div>
          : renderOptions(filtered, { activeIndex, listboxId, selected, setActiveIndex, choose })}
      {canCreate && <button id={`${listboxId}-${filtered.length}`} type="button" role="option" aria-selected="false" tabIndex={-1} data-active={activeIndex === filtered.length || undefined} onPointerMove={() => setActiveIndex(filtered.length)} className="slr-combobox__option slr-combobox__create" onMouseDown={(event) => event.preventDefault()} onClick={create}><span aria-hidden="true">+</span>{createMessage(trimmedQuery)}</button>}
    </div>}
    {name && <input type="hidden" name={name} value={selected} disabled={disabled} form={form} />}
  </div>;
});
Combobox.displayName = 'Combobox';

interface RenderOptionsContext {
  activeIndex: number;
  listboxId: string;
  selected: string;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
  choose: (option: ComboboxOption) => void;
}

function renderOptions(options: ComboboxOption[], context: RenderOptionsContext) {
  const groups = new Map<string, Array<{ option: ComboboxOption; index: number }>>();
  options.forEach((option, index) => {
    const group = option.group ?? '';
    groups.set(group, [...(groups.get(group) ?? []), { option, index }]);
  });
  return Array.from(groups, ([group, entries]) => {
    const content = entries.map(({ option, index }) => <button key={option.value} id={`${context.listboxId}-${index}`} type="button" role="option" aria-selected={context.selected === option.value} aria-disabled={option.disabled || undefined} disabled={option.disabled} tabIndex={-1} data-active={context.activeIndex === index || undefined} className="slr-combobox__option" onMouseDown={(event) => event.preventDefault()} onPointerMove={() => { if (!option.disabled) context.setActiveIndex(index); }} onClick={() => context.choose(option)}><span aria-hidden="true">{context.selected === option.value ? '✓' : ''}</span>{option.label}</button>);
    if (!group) return <React.Fragment key="ungrouped">{content}</React.Fragment>;
    return <div key={group} role="group" aria-label={group} className="slr-combobox__group"><div role="presentation" className="slr-combobox__label">{group}</div>{content}</div>;
  });
}
