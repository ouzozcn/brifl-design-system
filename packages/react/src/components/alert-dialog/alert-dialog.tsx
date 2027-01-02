"use client";

import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type { ComponentProps, ReactElement } from "react";

import type { WithClassName } from "../../lib/types";
import {
  DialogBody,
  DialogClose,
  type DialogCloseProps,
  DialogContent,
  type DialogContentProps,
  DialogDescription,
  type DialogDescriptionProps,
  DialogFooter,
  DialogHeader,
  type DialogHeaderProps,
  DialogTitle,
  type DialogTitleProps,
} from "../dialog";

export type AlertDialogProps = BaseAlertDialog.Root.Props;

/** Asks people to confirm something before it happens. A click outside does not close it, so they have to answer. */
export function AlertDialog(props: AlertDialogProps): ReactElement {
  return <BaseAlertDialog.Root {...props} />;
}

export type AlertDialogTriggerProps = WithClassName<BaseAlertDialog.Trigger.Props>;

/** Opens the dialog. Pass a Button through `render`. */
export function AlertDialogTrigger(props: AlertDialogTriggerProps): ReactElement {
  return <BaseAlertDialog.Trigger {...props} />;
}

export type AlertDialogCloseProps = DialogCloseProps;

/** Closes the dialog. Use one for each answer, and pass a Button through `render`. */
export function AlertDialogClose(props: AlertDialogCloseProps): ReactElement {
  return <DialogClose {...props} />;
}

export type AlertDialogContentProps = DialogContentProps;

/** The box with the question and its answers. */
export function AlertDialogContent(props: AlertDialogContentProps): ReactElement {
  return <DialogContent data-slot="alert-dialog-content" {...props} />;
}

export type AlertDialogHeaderProps = DialogHeaderProps;

/** The area at the top that holds the title. */
export function AlertDialogHeader({ status, ...props }: AlertDialogHeaderProps): ReactElement {
  return <DialogHeader data-slot="alert-dialog-header" status={status} {...props} />;
}

export type AlertDialogTitleProps = DialogTitleProps;

/** The question. Screen readers say it when the dialog opens. */
export function AlertDialogTitle(props: AlertDialogTitleProps): ReactElement {
  return <DialogTitle data-slot="alert-dialog-title" {...props} />;
}

/** The part that scrolls when the text is long. */
export function AlertDialogBody(props: ComponentProps<"div">): ReactElement {
  return <DialogBody data-slot="alert-dialog-body" {...props} />;
}

export type AlertDialogDescriptionProps = DialogDescriptionProps;

/** What happens if they go on. Screen readers say it after the title. */
export function AlertDialogDescription(props: AlertDialogDescriptionProps): ReactElement {
  return <DialogDescription data-slot="alert-dialog-description" {...props} />;
}

/** Holds the answers. Put the safe one first. */
export function AlertDialogFooter(props: ComponentProps<"div">): ReactElement {
  return <DialogFooter data-slot="alert-dialog-footer" {...props} />;
}
