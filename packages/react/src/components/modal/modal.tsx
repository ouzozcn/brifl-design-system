"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { WarningCircleIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ComponentProps, ReactElement } from "react";

import { backdrop } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type ModalProps = BaseDialog.Root.Props;

/**
 * Asks for attention before anything else can be used. Escape and a click outside close it. Set
 * `disablePointerDismissal` when people could lose what they typed.
 */
export function Modal(props: ModalProps): ReactElement {
  return <BaseDialog.Root {...props} />;
}

export type ModalTriggerProps = WithClassName<BaseDialog.Trigger.Props>;

/** Opens the modal. Pass a Button through `render`. */
export function ModalTrigger(props: ModalTriggerProps): ReactElement {
  return <BaseDialog.Trigger {...props} />;
}

export type ModalCloseProps = WithClassName<BaseDialog.Close.Props>;

/** Closes the modal. Pass a Button through `render`. */
export function ModalClose(props: ModalCloseProps): ReactElement {
  return <BaseDialog.Close {...props} />;
}

export type ModalContentProps = WithClassName<BaseDialog.Popup.Props>;

/** Set `role="alertdialog"` when the modal warns about something. Narrow it with a class such as `max-w-120`. */
export function ModalContent({ className, ...props }: ModalContentProps): ReactElement {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop
        data-slot="modal-backdrop"
        className={cn(
          backdrop,
          "transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
        )}
      />
      <BaseDialog.Viewport
        data-slot="modal-viewport"
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <BaseDialog.Popup
          data-slot="modal-content"
          {...props}
          className={cn(
            "flex max-h-full w-full max-w-120 flex-col overflow-hidden rounded-xl bg-popover font-brifl text-sm leading-normal text-popover-foreground shadow-dialog outline-none forced-colors:border",
            "transition-[opacity,scale] data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
            // On a phone held sideways, everything scrolls together. The text would have no room between header and footer.
            "[@media(max-height:30rem)]:overflow-y-auto",
            className,
          )}
        />
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

export interface ModalHeaderProps extends ComponentProps<"div"> {
  /** Shows an orange or red icon before the title. */
  status?: "warning" | "danger";
}

export function ModalHeader({ status, children, className, ...props }: ModalHeaderProps): ReactElement {
  return (
    <div
      data-slot="modal-header"
      {...props}
      className={cn("flex shrink-0 items-center gap-2.5 px-5 pt-5 sm:px-6 sm:pt-6", className)}
    >
      {status && (
        <WarningCircleIcon
          aria-hidden
          className={cn("size-6 shrink-0", status === "warning" ? "text-warning-strong" : "text-destructive-strong")}
        />
      )}
      {children}
    </div>
  );
}

export type ModalTitleProps = WithClassName<BaseDialog.Title.Props>;

/** Names the modal for screen readers, so every modal needs one. */
export function ModalTitle({ className, ...props }: ModalTitleProps): ReactElement {
  return (
    <BaseDialog.Title
      data-slot="modal-title"
      {...props}
      className={cn("text-lg leading-tight font-medium", className)}
    />
  );
}

/** A picture or colored area at the top, instead of a ModalHeader. Put the ModalTitle in the ModalBody. */
export function ModalMedia({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="modal-media"
      {...props}
      className={cn("shrink-0 overflow-hidden [&>img]:w-full [&>svg]:w-full", className)}
    />
  );
}

/** The part that scrolls when the content is long. */
export function ModalBody({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="modal-body"
      {...props}
      className={cn(
        "flex min-h-0 flex-col gap-5 overflow-y-auto px-5 pt-4 pb-1 last:pb-5 sm:px-6 sm:last:pb-6",
        "[@media(max-height:30rem)]:shrink-0 [@media(max-height:30rem)]:overflow-y-visible",
        "-outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring",
        className,
      )}
    />
  );
}

export type ModalDescriptionProps = WithClassName<BaseDialog.Description.Props>;

/** Text that screen readers read when the modal opens. */
export function ModalDescription({ className, ...props }: ModalDescriptionProps): ReactElement {
  return <BaseDialog.Description data-slot="modal-description" {...props} className={cn("text-muted-foreground", className)} />;
}

export function ModalFooter({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="modal-footer"
      {...props}
      className={cn("flex shrink-0 flex-wrap items-center justify-end gap-3 px-5 pt-5 pb-5 sm:px-6 sm:pb-6", className)}
    />
  );
}
