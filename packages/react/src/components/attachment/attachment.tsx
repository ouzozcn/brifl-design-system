"use client";

import { FileIcon, WarningCircleIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { focusRing } from "../../lib/styles";
import { SpinnerGraphic } from "../spinner/spinner-graphic";

export interface AttachmentProps extends Omit<ComponentProps<"li">, "children"> {
  /** The file name. A long one is cut off, and shows in full on hover. */
  name: string;
  /** The type or size, or what went wrong. */
  detail?: ReactNode;
  /** An icon for the file, or an `<img alt="">` of it. */
  icon?: ReactNode;
  /** `uploading` turns a spinner, `error` turns the box red. Say what went wrong in `detail`. */
  status?: "ready" | "uploading" | "error";
  /** Adds a remove button. */
  onRemove?: () => void;
  /** Names the remove button. Defaults to "Remove", followed by the name. */
  removeLabel?: string;
}

/** A file that goes with a message. Put it in an AttachmentList. */
export function Attachment({
  name,
  detail,
  icon = <FileIcon />,
  status = "ready",
  onRemove,
  removeLabel = `Remove ${name}`,
  className,
  ...props
}: AttachmentProps): ReactElement {
  return (
    <li
      data-slot="attachment"
      data-status={status}
      {...props}
      className={cn(
        "flex h-12 w-60 max-w-full min-w-0 items-center gap-2.5 rounded-lg border border-border bg-background py-1 pr-2 pl-1.5 text-left font-brifl text-foreground",
        status === "error" && "border-destructive/40 bg-destructive-subtle",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted text-muted-foreground [&>img]:size-full [&>img]:object-cover [&>svg]:size-5",
          status === "error" && "bg-transparent text-destructive-strong",
        )}
      >
        {status === "uploading" ? <SpinnerGraphic /> : status === "error" ? <WarningCircleIcon /> : icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span title={name} className="truncate text-sm leading-tight font-medium">
          {name}
        </span>
        {detail && (
          <span className={cn("truncate text-xs leading-tight", status === "error" ? "text-destructive-strong" : "text-muted-foreground")}>
            {detail}
          </span>
        )}
      </span>
      {onRemove && (
        <button
          type="button"
          data-slot="attachment-remove"
          aria-label={removeLabel}
          onClick={onRemove}
          className={cn(
            "relative flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground after:absolute hover:bg-foreground/10 hover:text-foreground pointer-coarse:after:-inset-2.5",
            focusRing,
            "outline-offset-0",
          )}
        >
          <XIcon aria-hidden size={14} weight="bold" />
        </button>
      )}
    </li>
  );
}

export type AttachmentListProps = ComponentProps<"ul">;

/** The files of one message. */
export function AttachmentList({ className, ...props }: AttachmentListProps): ReactElement {
  return (
    <ul
      aria-label="Attachments"
      data-slot="attachment-list"
      {...props}
      className={cn("flex max-w-full list-none flex-wrap gap-2 group-data-[from=user]/message:justify-end", className)}
    />
  );
}
