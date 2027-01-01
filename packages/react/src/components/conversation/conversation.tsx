"use client";

import { ArrowDownIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { type ComponentProps, type ReactElement, useEffect, useRef, useState } from "react";

import { Button } from "../button";

export interface ConversationProps extends ComponentProps<"div"> {
  /** Names the conversation for screen readers. */
  "aria-label"?: string;
  /** The text of the button that goes back to the newest message. */
  latestLabel?: string;
}

/**
 * Holds the messages and scrolls them. It follows a reply while it is written, and stops as soon as people scroll up.
 * Give it a height, or put it in a flex column.
 */
export function Conversation({
  "aria-label": label = "Conversation",
  latestLabel = "Latest message",
  className,
  children,
  ...props
}: ConversationProps): ReactElement {
  const view = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const following = useRef(true);
  const lastTop = useRef(0);
  const [away, setAway] = useState(false);

  useEffect(() => {
    const box = view.current!;
    const follow = () => {
      if (!following.current) return;
      box.scrollTop = box.scrollHeight;
      // The scroll event comes later. Without this, scrolling up before it arrives would not count.
      lastTop.current = box.scrollTop;
    };
    const observer = new ResizeObserver(follow);
    observer.observe(content.current!);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  function checkPosition() {
    const box = view.current!;
    const atEnd = box.scrollHeight - box.scrollTop - box.clientHeight < 40;
    // Only scrolling up stops it. A long piece of a reply can also leave the end out of view for a moment.
    following.current = atEnd || (following.current && box.scrollTop >= lastTop.current);
    lastTop.current = box.scrollTop;
    setAway(!following.current);
  }

  return (
    <div data-slot="conversation" {...props} className={cn("relative flex min-h-0 flex-1 flex-col font-brifl", className)}>
      <div
        ref={view}
        role="log"
        aria-label={label}
        // A reply arrives in many small pieces. Each Message says once when it starts and when it is complete.
        aria-live="off"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- lets the keyboard scroll it
        tabIndex={0}
        onScroll={checkPosition}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain -outline-offset-2 [scrollbar-color:var(--disabled-foreground)_transparent] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-ring"
      >
        <div data-slot="conversation-content" ref={content} className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4 sm:p-6">
          {children}
        </div>
      </div>
      {away && (
        <Button
          size="sm"
          variant="secondary"
          startIcon={<ArrowDownIcon aria-hidden weight="bold" />}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full shadow-soft"
          onClick={() => {
            view.current!.scrollTop = view.current!.scrollHeight;
            view.current!.focus({ preventScroll: true });
          }}
        >
          {latestLabel}
        </Button>
      )}
    </div>
  );
}
