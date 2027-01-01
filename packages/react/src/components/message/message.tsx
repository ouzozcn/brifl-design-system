"use client";

import { cn } from "cn";
import { type ComponentProps, type ReactElement, useEffect, useRef } from "react";

import { announce } from "../../lib/announce";

export interface MessageProps extends ComponentProps<"article"> {
  /** Who wrote it. A person's message is a bubble on the right, a reply uses the full width. */
  from: "user" | "assistant";
  /** Who screen readers say wrote it, such as the name of your assistant. */
  author?: string;
  /** The reply is still being written. Screen readers hear when it starts and when it is complete. */
  streaming?: boolean;
  /** What screen readers hear when the reply starts. */
  startLabel?: string;
  /** What screen readers hear when the reply is complete. */
  doneLabel?: string;
}

/** One message of a Conversation. Put MessageText in it, with any attachments, steps, sources or actions. */
export function Message({
  from,
  author = from === "user" ? "You" : "Assistant",
  streaming = false,
  startLabel = `${author} is replying`,
  doneLabel = `${author} replied`,
  className,
  children,
  ...props
}: MessageProps): ReactElement {
  const wasStreaming = useRef(false);
  useEffect(() => {
    if (streaming !== wasStreaming.current) announce(streaming ? startLabel : doneLabel);
    wasStreaming.current = streaming;
  }, [streaming, startLabel, doneLabel]);

  return (
    <article
      data-slot="message"
      data-from={from}
      data-streaming={streaming || undefined}
      {...props}
      className={cn(
        "group/message flex w-full min-w-0 flex-col gap-3 font-brifl text-foreground",
        from === "user" && "items-end",
        className,
      )}
    >
      <h3 data-slot="message-author" className="sr-only">{author}</h3>
      {children}
    </article>
  );
}

export type MessageTextProps = ComponentProps<"div">;

/**
 * The words of a message. Put paragraphs, lists, headings, tables and code in it, for example from a Markdown renderer.
 * While the message is `streaming`, a dot marks where the next words appear.
 */
export function MessageText({ className, ...props }: MessageTextProps): ReactElement {
  return (
    <div
      data-slot="message-text"
      {...props}
      className={cn(
        "flex max-w-full min-w-0 flex-col gap-3 text-base leading-relaxed wrap-anywhere sm:text-sm sm:leading-relaxed",
        "group-data-[from=user]/message:max-w-[85%] group-data-[from=user]/message:rounded-xl group-data-[from=user]/message:rounded-br-sm group-data-[from=user]/message:bg-accent-strong group-data-[from=user]/message:px-4 group-data-[from=user]/message:py-2.5 group-data-[from=user]/message:whitespace-pre-wrap",
        "[&_:is(h1,h2,h3,h4,p,ol,ul,pre,table)]:m-0 [&_:is(h1,h2,h3,h4)]:text-base [&_:is(h1,h2,h3,h4)]:leading-tight [&_:is(h1,h2,h3,h4)]:font-medium [&_strong]:font-medium",
        "[&_ol]:list-decimal [&_ul]:list-disc [&_:is(ol,ul)]:flex [&_:is(ol,ul)]:flex-col [&_:is(ol,ul)]:gap-1.5 [&_:is(ol,ul)]:pl-5 [&_li]:marker:text-muted-foreground",
        "[&_a]:text-accent-foreground [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-3 [&_a]:hover:decoration-2",
        "[&_code]:rounded-sm [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.9em]",
        "[&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-muted [&_pre]:p-4 [&_pre_code]:p-0",
        "[&_table]:block [&_table]:w-fit [&_table]:border-spacing-0 [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:rounded-lg [&_table]:border [&_table]:border-border [&_:is(th,td)]:px-3 [&_:is(th,td)]:py-2 [&_:is(th,td)]:text-left [&_th]:bg-muted [&_th]:font-medium [&_td]:border-t [&_td]:border-border",
        // The dot follows the last words, or stands alone before the first ones.
        "group-data-streaming/message:[&:empty,&>:last-child]:after:ml-1 group-data-streaming/message:[&:empty,&>:last-child]:after:inline-block group-data-streaming/message:[&:empty,&>:last-child]:after:size-2.5 group-data-streaming/message:[&:empty,&>:last-child]:after:rounded-full group-data-streaming/message:[&:empty,&>:last-child]:after:bg-accent-foreground group-data-streaming/message:[&:empty,&>:last-child]:after:content-['']",
        "group-data-streaming/message:[&:empty,&>:last-child]:after:animate-pulse motion-reduce:[&:empty,&>:last-child]:after:animate-none",
        className,
      )}
    />
  );
}

export type MessageActionsProps = ComponentProps<"div">;

/** Small buttons below a message, such as copy and try again. They stay hidden until the reply is complete. */
export function MessageActions({ className, ...props }: MessageActionsProps): ReactElement {
  return (
    <div
      data-slot="message-actions"
      {...props}
      className={cn("-mt-1 -ml-2 flex flex-wrap items-center gap-1 text-muted-foreground group-data-streaming/message:hidden", className)}
    />
  );
}
