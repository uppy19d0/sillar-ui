import { isBelowLayerOf, isTopLayer, registerLayer } from './layer';

export interface DismissableLayerOptions {
  branches?: Array<HTMLElement | null>;
  onDismiss: () => void;
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
}

/**
 * Dismisses a non-modal layer when a pointer starts outside it, or with Escape while it is the top one.
 * Being registered above a dialog is what lets it hold focus and handle Escape before that dialog does.
 */
export function activateDismissableLayer(container: HTMLElement, options: DismissableLayerOptions) {
  const unregisterLayer = registerLayer(container);
  const handlePointerDown = (event: PointerEvent) => {
    const target = event.target as Node;
    if (container.contains(target) || isBelowLayerOf(container, target)) return;
    if (options.branches?.some((branch) => branch?.contains(target))) return;
    options.onDismiss();
  };
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || event.defaultPrevented || !isTopLayer(container)) return;
    options.onEscapeKeyDown?.(event);
  };
  document.addEventListener('pointerdown', handlePointerDown);
  document.addEventListener('keydown', handleKeyDown);
  return () => {
    document.removeEventListener('pointerdown', handlePointerDown);
    document.removeEventListener('keydown', handleKeyDown);
    unregisterLayer();
  };
}
