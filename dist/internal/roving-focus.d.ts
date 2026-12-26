import { type RefObject } from 'react';
export type FocusDirection = 'first' | 'last' | 'next' | 'previous';
export interface MoveFocusOptions {
    direction: FocusDirection;
    loop?: boolean;
}
/** Moves focus within an ordered collection while respecting its loop policy. */
export declare function moveFocus(items: HTMLElement[], current: HTMLElement | null, { direction, loop }: MoveFocusOptions): HTMLElement | null;
/**
 * Value of the item that Tab must reach: the selected one or, when it is missing or disabled, the first enabled.
 * Items expose their value as `data-value`. Returns null until the group is mounted.
 */
export declare function useTabStop(rootRef: RefObject<HTMLElement | null>, selector: string, selected: string): string | null;
//# sourceMappingURL=roving-focus.d.ts.map