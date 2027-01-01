"use client";

import { CheckIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { type ComponentProps, type ReactElement, type ReactNode, useEffect, useId, useMemo, useRef } from "react";

import { keepFocus } from "../../lib/keep-focus";
import { Button } from "../button";

type Change = { kind: "same" | "removed" | "added"; text: string };

/** Comparing takes the product of both lengths. Above this, the whole text counts as changed. */
const maxComparisons = 4_000_000;

/** Compares two texts word by word. */
function compareWords(before: string, after: string): Change[] {
  const a = before.match(/\s+|\S+/g) ?? [];
  const b = after.match(/\s+|\S+/g) ?? [];
  if (a.length * b.length > maxComparisons) {
    return [
      { kind: "removed", text: before },
      { kind: "added", text: after },
    ];
  }
  // lengths[i][j] is the longest run of words that a from i and b from j share.
  const lengths = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      lengths[i]![j] = a[i] === b[j] ? lengths[i + 1]![j + 1]! + 1 : Math.max(lengths[i + 1]![j]!, lengths[i]![j + 1]!);
    }
  }
  const changes: Change[] = [];
  let removed = "";
  let added = "";
  const flush = () => {
    if (removed) changes.push({ kind: "removed", text: removed });
    if (added) changes.push({ kind: "added", text: added });
    removed = added = "";
  };
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    // A space between two changed words belongs to the change, so that they read as one.
    const space = a[i] === b[j] && a[i]?.trim() === "" && (removed || added) && a[i + 1] !== b[j + 1];
    if (space) {
      removed += a[i++];
      added += b[j++];
    } else if (i < a.length && a[i] === b[j]) {
      flush();
      const last = changes.at(-1);
      if (last?.kind === "same") last.text += a[i];
      else changes.push({ kind: "same", text: a[i]! });
      i++;
      j++;
    } else if (j >= b.length || (i < a.length && lengths[i + 1]![j]! >= lengths[i]![j + 1]!)) removed += a[i++];
    else added += b[j++];
  }
  flush();
  return changes;
}

export interface SuggestedEditProps extends Omit<ComponentProps<"div">, "title" | "children"> {
  /** What changes, and why if it is not clear from the text. */
  title: ReactNode;
  /** The text as it is now. */
  before: string;
  /** The text as the assistant suggests it. */
  after: string;
  /** `accepted` shows the new text and `discarded` the old one, without buttons. */
  status?: "pending" | "accepted" | "discarded";
  /** Called when people keep the change. Save the new text, and set `status`. */
  onAccept: () => void;
  /** Called when people throw the change away. Set `status`. */
  onDiscard: () => void;
  /** The text of the button that keeps the change. */
  acceptLabel?: ReactNode;
  /** The text of the button that throws it away. */
  discardLabel?: ReactNode;
  /** What shows after people accept it. */
  acceptedLabel?: ReactNode;
  /** What shows after people discard it. */
  discardedLabel?: ReactNode;
  /** What screen readers hear before words that go away. */
  removedLabel?: string;
  /** What screen readers hear before new words. */
  addedLabel?: string;
}

/** A change to a text that a person keeps or throws away. It marks the words that differ. */
export function SuggestedEdit({
  title,
  before,
  after,
  status = "pending",
  onAccept,
  onDiscard,
  acceptLabel = "Accept",
  discardLabel = "Discard",
  acceptedLabel = "Accepted",
  discardedLabel = "Discarded",
  removedLabel = "Removed",
  addedLabel = "Added",
  className,
  ...props
}: SuggestedEditProps): ReactElement {
  const id = useId();
  const answered = useRef(false);
  const changes = useMemo(() => compareWords(before, after), [before, after]);

  useEffect(() => {
    if (status !== "pending" && answered.current) keepFocus(id);
    answered.current = false;
  }, [status, id]);

  function answer(callback: () => void) {
    answered.current = true;
    callback();
  }

  return (
    <div
      role="group"
      tabIndex={-1}
      aria-labelledby={id}
      data-slot="suggested-edit"
      data-status={status}
      {...props}
      className={cn(
        "flex w-full flex-col overflow-hidden rounded-xl border border-border bg-card font-brifl text-sm text-foreground shadow-raised outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring",
        className,
      )}
    >
      <div data-slot="suggested-edit-header" className="flex min-h-[49px] flex-wrap items-center justify-between gap-2 border-b border-border py-2 pr-2 pl-[15px]">
        <h4 id={id} data-slot="suggested-edit-title" className="leading-tight font-medium">{title}</h4>
        {status === "pending" ? (
          <div data-slot="suggested-edit-actions" className="ml-auto flex gap-1">
            <Button size="sm" variant="text" startIcon={<XIcon aria-hidden weight="bold" />} onClick={() => answer(onDiscard)}>
              {discardLabel}
            </Button>
            <Button size="sm" variant="secondary" startIcon={<CheckIcon aria-hidden weight="bold" />} onClick={() => answer(onAccept)}>
              {acceptLabel}
            </Button>
          </div>
        ) : (
          <span data-slot="suggested-edit-outcome" className="pr-2 text-muted-foreground">{status === "accepted" ? acceptedLabel : discardedLabel}</span>
        )}
      </div>
      <p data-slot="suggested-edit-text" className="p-[15px] leading-relaxed whitespace-pre-wrap wrap-anywhere">
        {status === "accepted" && after}
        {status === "discarded" && before}
        {status === "pending" &&
          changes.map(({ kind, text }, index) => {
            // oxlint-disable react/no-array-index-key
            if (kind === "removed")
              return <del key={index} className="rounded-sm bg-destructive-subtle text-destructive-strong decoration-1"><span className="sr-only"> {removedLabel}: </span>{text}</del>;
            if (kind === "added")
              return <ins data-slot="suggested-edit-added" key={index} className="rounded-sm bg-success-subtle [del+&]:ml-1 text-success-strong decoration-1 underline-offset-3"><span className="sr-only"> {addedLabel}: </span>{text}</ins>;
            return <span key={index}>{text}</span>;
            // oxlint-enable react/no-array-index-key
          })}
      </p>
    </div>
  );
}
