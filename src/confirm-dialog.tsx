import * as React from 'react';
import { Button, type ButtonProps } from './button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  type DialogContentProps,
  type DialogProps,
} from './dialog';
import { useControllableState } from './internal';
import { useLocale } from './locale';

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

export function ConfirmDialog({
  trigger,
  title,
  description,
  children,
  confirmLabel,
  cancelLabel,
  confirmVariant = 'destructive',
  confirmLoading = false,
  onConfirm,
  contentProps,
  open,
  defaultOpen = false,
  onOpenChange,
}: ConfirmDialogProps) {
  const { messages } = useLocale();
  const [resolvedOpen, setOpen] = useControllableState({ value: open, defaultValue: defaultOpen, onChange: onOpenChange });
  const [pending, setPending] = React.useState(false);
  const confirm = (event: React.MouseEvent<HTMLButtonElement>) => {
    const result = onConfirm?.(event);
    if (event.defaultPrevented) return;
    if (!(result instanceof Promise)) { setOpen(false); return; }
    setPending(true);
    result.then(() => setOpen(false), () => undefined).finally(() => setPending(false));
  };
  return (
    <Dialog open={resolvedOpen} onOpenChange={setOpen}>
      {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}
      <DialogContent {...contentProps}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? <DialogDescription>{description}</DialogDescription> : null}
        </DialogHeader>
        {children}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">{cancelLabel ?? messages.cancel}</Button>
          </DialogClose>
          <Button variant={confirmVariant} loading={confirmLoading || pending} onClick={confirm}>
            {confirmLabel ?? messages.confirm}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
