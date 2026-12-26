export interface DismissableLayerOptions {
    branches?: Array<HTMLElement | null>;
    onDismiss: () => void;
    onEscapeKeyDown?: (event: KeyboardEvent) => void;
}
/**
 * Dismisses a non-modal layer when a pointer starts outside it, or with Escape while it is the top one.
 * Being registered above a dialog is what lets it hold focus and handle Escape before that dialog does.
 */
export declare function activateDismissableLayer(container: HTMLElement, options: DismissableLayerOptions): () => void;
//# sourceMappingURL=dismissable-layer.d.ts.map