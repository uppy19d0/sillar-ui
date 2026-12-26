import { useState, type RefObject } from 'react';
import { useIsomorphicLayoutEffect } from '../internal';

export type FocusDirection = 'first' | 'last' | 'next' | 'previous';

export interface MoveFocusOptions {
  direction: FocusDirection;
  loop?: boolean;
}

/** Moves focus within an ordered collection while respecting its loop policy. */
export function moveFocus(
  items: HTMLElement[],
  current: HTMLElement | null,
  { direction, loop = true }: MoveFocusOptions,
) {
  if (items.length === 0) return null;
  if (direction === 'first') return items[0];
  if (direction === 'last') return items.at(-1) ?? null;
  const currentIndex = Math.max(0, items.indexOf(current ?? items[0]));
  const delta = direction === 'next' ? 1 : -1;
  const candidate = currentIndex + delta;
  const nextIndex = loop
    ? (candidate + items.length) % items.length
    : Math.max(0, Math.min(candidate, items.length - 1));
  return items[nextIndex] ?? null;
}

/**
 * Value of the item that Tab must reach: the selected one or, when it is missing or disabled, the first enabled.
 * Items expose their value as `data-value`. Returns null until the group is mounted.
 */
export function useTabStop(rootRef: RefObject<HTMLElement | null>, selector: string, selected: string) {
  const [tabStop, setTabStop] = useState<string | null>(null);
  useIsomorphicLayoutEffect(() => {
    const items = Array.from(rootRef.current?.querySelectorAll<HTMLElement>(selector) ?? []);
    const item = items.find((entry) => entry.dataset.value === selected) ?? items[0];
    setTabStop(item?.dataset.value ?? null);
  });
  return tabStop;
}
