"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import { CheckCircleIcon, InfoIcon, WarningCircleIcon, XCircleIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ReactElement, ReactNode } from "react";

import { focusRing } from "../../lib/styles";
import { Button } from "../button";
import { SpinnerGraphic } from "../spinner/spinner-graphic";

export type ToastStatus = "success" | "error" | "warning" | "info" | "loading";

export interface ToastAction {
  /** Say what happens, such as "Undo". */
  label: ReactNode;
  /** Runs when people select the button. The toast closes afterwards. */
  onClick: () => void;
}

export interface ToastOptions {
  /** A second line with more detail. */
  description?: ReactNode;
  /** One button, for something like "Undo". */
  action?: ToastAction;
  /**
   * How long it stays, in milliseconds. `0` keeps it until people close it, which is the default for an error.
   * A toast with an action stays for 10 seconds.
   */
  timeout?: number;
  /** A toast with the same id as an open one replaces it. */
  id?: string;
  /** Called when it closes, for any reason. */
  onClose?: () => void;
}

interface ToastData {
  action?: ToastAction;
}

const manager = BaseToast.createToastManager<ToastData>();

const withAction = 10_000;

function getOptions(title: ReactNode, { action, timeout, ...options }: ToastOptions = {}, status?: ToastStatus) {
  const stays = status === "error" || status === "loading";
  return {
    ...options,
    title,
    type: status,
    // An error interrupts a screen reader, the others wait.
    priority: status === "error" ? ("high" as const) : ("low" as const),
    timeout: timeout ?? (stays ? 0 : action ? withAction : undefined),
    data: { action },
  };
}

const add = (status?: ToastStatus) => (title: ReactNode, options?: ToastOptions) =>
  manager.add(getOptions(title, options, status));

/** The text of a toast, or its text and options. */
type ToastContent = ReactNode | (ToastOptions & { title: ReactNode });

function fromContent(content: ToastContent, status: ToastStatus) {
  if (typeof content === "object" && content !== null && "title" in content) {
    const { title, ...options } = content;
    return getOptions(title, options, status);
  }
  return getOptions(content as ReactNode, undefined, status);
}

/** Shows a short message from anywhere in the app, and returns its id. The app needs one Toaster. */
export const toast = Object.assign(add(), {
  success: add("success"),
  error: add("error"),
  warning: add("warning"),
  info: add("info"),
  /** Stays until it is closed or replaced. For a promise, `toast.promise` does both. */
  loading: add("loading"),
  /** Follows a promise: one message while it runs, and another when it is done or has failed. */
  promise: <Value,>(
    promise: Promise<Value>,
    messages: {
      loading: ToastContent;
      success: ToastContent | ((value: Value) => ToastContent);
      error: ToastContent | ((error: unknown) => ToastContent);
    },
  ): Promise<Value> =>
    manager.promise(promise, {
      loading: fromContent(messages.loading, "loading"),
      success: (value) =>
        fromContent(typeof messages.success === "function" ? messages.success(value) : messages.success, "success"),
      error: (error) =>
        fromContent(typeof messages.error === "function" ? messages.error(error) : messages.error, "error"),
    }),
  /** Closes one toast, or all of them without an id. */
  close: (id?: string) => manager.close(id),
});

const icons: Record<ToastStatus, ReactNode> = {
  success: <CheckCircleIcon weight="fill" aria-hidden className="text-success-strong" />,
  error: <XCircleIcon weight="fill" aria-hidden className="text-destructive-strong" />,
  warning: <WarningCircleIcon weight="fill" aria-hidden className="text-warning-strong" />,
  info: <InfoIcon weight="fill" aria-hidden className="text-info-strong" />,
  loading: <SpinnerGraphic className="text-accent-foreground" />,
};

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface ToasterProps {
  /** The corner or edge of the page. Toasts span the width of a phone. */
  position?: ToastPosition;
  /** How long a toast stays when it does not say so itself, in milliseconds. */
  timeout?: number;
  /** How many toasts show at once. Older ones come back when there is room. */
  limit?: number;
  /** Names the area with the toasts for screen readers. */
  "aria-label"?: string;
  /** Names the close button of each toast. */
  closeLabel?: string;
  className?: string;
}

/** The place where toasts appear. Put one in the app, next to its outermost element. */
export function Toaster({
  position = "bottom-right",
  timeout = 5000,
  limit = 3,
  "aria-label": label = "Notifications",
  closeLabel = "Close",
  className,
}: ToasterProps): ReactElement {
  const [edge, side] = position.split("-") as ["top" | "bottom", "left" | "center" | "right"];
  return (
    <BaseToast.Provider toastManager={manager} timeout={timeout} limit={limit}>
      <BaseToast.Portal>
        <BaseToast.Viewport
          data-slot="toaster"
          aria-label={label}
          className={cn(
            // Above dialogs, which are on 50.
            "fixed inset-x-4 z-60 mx-auto font-brifl sm:w-90",
            edge === "top" ? "top-4 sm:top-6" : "bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6",
            side === "left" && "sm:right-auto sm:left-6",
            side === "right" && "sm:right-6 sm:left-auto",
            className,
          )}
        >
          <ToastList edge={edge} side={side} closeLabel={closeLabel} />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

function ToastList({
  edge,
  side,
  closeLabel,
}: {
  edge: "top" | "bottom";
  side: "left" | "center" | "right";
  closeLabel: string;
}) {
  const { toasts, close } = BaseToast.useToastManager<ToastData>();
  const away = edge === "top" ? "up" : "down";
  return toasts.map((item) => {
    const action = item.data?.action;
    const icon = item.type && icons[item.type as ToastStatus];
    return (
      <BaseToast.Root
        key={item.id}
        toast={item}
        data-slot="toast"
        data-status={item.type}
        swipeDirection={side === "center" ? away : [away, side]}
        className={cn(
          "absolute inset-x-0 z-[calc(100-var(--toast-index))] rounded-xl border border-border bg-popover text-popover-foreground shadow-dialog select-none",
          // `--away` points from the edge of the page to its middle.
          edge === "top" ? "top-0 origin-top [--away:1]" : "bottom-0 origin-bottom [--away:-1]",
          "[--gap:0.75rem] [--peek:0.75rem] [--scale:calc(max(0,1-var(--toast-index)*0.06))]",
          "[--front:var(--toast-frontmost-height,var(--toast-height))]",
          // Closed up, the older ones show their edge behind the newest. Open, they are in a column.
          "h-(--front) data-expanded:h-(--toast-height)",
          "[--y:calc(var(--away)*(var(--toast-index)*var(--peek)+(1-var(--scale))*var(--front)))]",
          "data-expanded:[--y:calc(var(--away)*(var(--toast-offset-y)+var(--toast-index)*var(--gap)))] data-expanded:[--scale:1]",
          "transform-[translate(var(--toast-swipe-movement-x),calc(var(--toast-swipe-movement-y)+var(--y)))_scale(var(--scale))]",
          "transition-[transform,opacity,height] duration-400 ease-out data-swiping:transition-none motion-reduce:transition-none",
          // Keeps the column open while the pointer crosses the gaps.
          "after:absolute after:inset-x-0 after:h-[calc(var(--gap)+1px)]",
          edge === "top" ? "after:bottom-full" : "after:top-full",
          "data-limited:opacity-0",
          "data-starting-style:transform-[translateY(calc(var(--away)*-150%))]",
          "data-ending-style:opacity-0 [&[data-ending-style]:not([data-limited],[data-swipe-direction])]:transform-[translateY(calc(var(--away)*-150%))]",
          "data-ending-style:data-[swipe-direction=down]:transform-[translateY(calc(var(--toast-swipe-movement-y)+150%))]",
          "data-ending-style:data-[swipe-direction=up]:transform-[translateY(calc(var(--toast-swipe-movement-y)-150%))]",
          "data-ending-style:data-[swipe-direction=left]:transform-[translateX(calc(var(--toast-swipe-movement-x)-150%))]",
          "data-ending-style:data-[swipe-direction=right]:transform-[translateX(calc(var(--toast-swipe-movement-x)+150%))]",
          focusRing,
        )}
      >
        <BaseToast.Content
          data-slot="toast-content"
          className="flex gap-2.5 overflow-hidden px-[15px] py-[13px] text-sm leading-normal transition-opacity data-behind:opacity-0 data-expanded:opacity-100 motion-reduce:transition-none"
        >
          {icon && <span className="shrink-0 [&_svg]:size-5">{icon}</span>}
          <div className="min-w-0 flex-1 wrap-anywhere">
            <BaseToast.Title render={<p data-slot="toast-title" />} className="font-medium" />
            <BaseToast.Description data-slot="toast-description" className="text-muted-foreground" />
          </div>
          {action && (
            <Button
              size="sm"
              variant="secondary"
              data-slot="toast-action"
              className="-my-1.5 self-center"
              onClick={() => {
                action.onClick();
                close(item.id);
              }}
            >
              {action.label}
            </Button>
          )}
          <BaseToast.Close
            data-slot="toast-close"
            aria-label={closeLabel}
            className={cn(
              "relative size-5 shrink-0 cursor-pointer rounded-sm text-muted-foreground hover:bg-foreground/10",
              "after:absolute after:-inset-1 pointer-coarse:after:-inset-3",
              focusRing,
              "outline-offset-0",
            )}
          >
            <XIcon aria-hidden size={20} />
          </BaseToast.Close>
        </BaseToast.Content>
      </BaseToast.Root>
    );
  });
}
