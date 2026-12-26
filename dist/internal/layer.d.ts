export declare function registerLayer(layer: HTMLElement): () => void;
export declare function isTopLayer(layer: HTMLElement): boolean;
/** Whether `target` sits in a layer opened after `layer`, such as a select inside a popover. */
export declare function isBelowLayerOf(layer: HTMLElement, target: Node): boolean;
/** A dialog keeps trapping focus while the layers above it live inside its own content. */
export declare function trapsFocus(layer: HTMLElement): boolean;
export declare const toastViewportSelector = "[data-slot=\"toast-viewport\"]";
export declare function lockBodyScroll(): () => void;
/** Hides every branch outside a modal portal and safely supports nested modals. */
export declare function makeOutsideContentInert(portal: HTMLElement): () => void;
//# sourceMappingURL=layer.d.ts.map