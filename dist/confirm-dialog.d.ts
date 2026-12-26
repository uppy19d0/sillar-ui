import * as React from 'react';
import { type ButtonProps } from './button';
import { type DialogContentProps, type DialogProps } from './dialog';
export interface ConfirmDialogProps extends Omit<DialogProps, 'children'> {
    trigger?: React.ReactNode;
    title: React.ReactNode;
    description?: React.ReactNode;
    children?: React.ReactNode;
    confirmLabel?: React.ReactNode;
    cancelLabel?: React.ReactNode;
    confirmVariant?: ButtonProps['variant'];
    confirmLoading?: boolean;
    /**
     * Return a promise to keep the dialog open, with the button loading, until it settles.
     * It closes when the promise resolves and stays open when it rejects, so show the error yourself.
     */
    onConfirm?: (event: React.MouseEvent<HTMLButtonElement>) => unknown;
    contentProps?: Omit<DialogContentProps, 'children'>;
}
export declare function ConfirmDialog({ trigger, title, description, children, confirmLabel, cancelLabel, confirmVariant, confirmLoading, onConfirm, contentProps, open, defaultOpen, onOpenChange, }: ConfirmDialogProps): React.JSX.Element;
//# sourceMappingURL=confirm-dialog.d.ts.map