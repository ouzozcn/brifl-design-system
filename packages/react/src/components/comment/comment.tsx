"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { Toggle } from "@base-ui/react/toggle";
import { CaretDownIcon, ChatTextIcon, HeartIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { type ComponentProps, type ReactElement, type ReactNode, useId, useState } from "react";

import { fieldBox, focusRing } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";
import { Button } from "../button";

export interface CommentProps extends ComponentProps<"article"> {
  /** An Avatar of the writer. */
  avatar?: ReactNode;
  /** The name of the person who wrote it. */
  author: ReactNode;
  /** A few words about the writer, such as a job title. */
  detail?: ReactNode;
  /** When it was written. */
  time?: ReactNode;
}

/** Feedback from one person. Put CommentText first, then the actions and replies. */
export function Comment({
  avatar,
  author,
  detail,
  time,
  className,
  children,
  ...props
}: CommentProps): ReactElement {
  const id = useId();
  return (
    <article
      aria-labelledby={id}
      data-slot="comment"
      {...props}
      className={cn("flex w-full gap-3 font-brifl text-foreground", className)}
    >
      {avatar && <div className="shrink-0">{avatar}</div>}
      <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
        <header>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span id={id} className="text-sm leading-tight font-medium">
              {author}
            </span>
            {detail && <span className="text-xs leading-tight text-muted-foreground">{detail}</span>}
          </div>
          {time && <div data-slot="comment-date" className="mt-0.5 text-xs leading-tight text-muted-foreground">{time}</div>}
        </header>
        {children}
      </div>
    </article>
  );
}

export type CommentTextProps = ComponentProps<"div">;

export function CommentText({ className, ...props }: CommentTextProps): ReactElement {
  return (
    <div
      data-slot="comment-text"
      {...props}
      className={cn("text-sm leading-normal wrap-anywhere [&_a]:text-accent-foreground [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-3 [&_a]:hover:decoration-2", className)}
    />
  );
}

export type CommentActionsProps = ComponentProps<"div">;

export function CommentActions({ className, ...props }: CommentActionsProps): ReactElement {
  return (
    <div data-slot="comment-actions" {...props} className={cn("-mx-1 flex items-center gap-4", className)} />
  );
}

const actionStyle = cn(
  "relative flex cursor-pointer items-center gap-2 rounded-sm px-1 text-sm leading-tight text-muted-foreground tabular-nums",
  "transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:text-disabled-foreground motion-reduce:transition-none",
  "after:absolute after:-inset-0.5 pointer-coarse:after:-inset-x-2 pointer-coarse:after:-inset-y-3",
  focusRing,
  "outline-offset-0",
);

export interface CommentLikeButtonProps extends Omit<WithClassName<Toggle.Props<string>>, "children" | "value"> {
  /** How many people like it. Include the person who is looking once they do. */
  count: number;
  /** Names the button, followed by the count. */
  label?: string;
}

export function CommentLikeButton({
  count,
  label = "Like",
  className,
  ...props
}: CommentLikeButtonProps): ReactElement {
  return (
    <Toggle
      data-slot="comment-like"
      aria-label={`${label}, ${count}`}
      {...props}
      className={cn(actionStyle, "group/like", className)}
    >
      <HeartIcon aria-hidden size={20} className="group-data-pressed/like:hidden" />
      <HeartIcon aria-hidden size={20} weight="fill" className="hidden text-destructive group-data-pressed/like:block" />
      {count}
    </Toggle>
  );
}

export interface CommentReplyButtonProps extends Omit<ComponentProps<"button">, "children"> {
  /** How many replies there are. */
  count: number;
  /** Names the button for screen readers. */
  label?: string;
}

export function CommentReplyButton({
  count,
  label = "Reply",
  className,
  ...props
}: CommentReplyButtonProps): ReactElement {
  return (
    <button
      type="button"
      data-slot="comment-reply"
      aria-label={`${label}, ${count}`}
      {...props}
      className={cn(actionStyle, className)}
    >
      <ChatTextIcon aria-hidden size={20} />
      {count}
    </button>
  );
}

export interface CommentReplyFormProps {
  /** The placeholder, which also names the field. */
  placeholder?: string;
  /** Called with the reply. The field is empty again afterwards. */
  onReply: (text: string) => void;
  /** The text of the button that sends the reply. */
  submitLabel?: ReactNode;
  /** Extra buttons at the start of the bar, for example to attach a file. */
  tools?: ReactNode;
  /** Puts the cursor in the field when the form appears. */
  autoFocus?: boolean;
  className?: string;
}

/** A field to write a reply. */
export function CommentReplyForm({
  placeholder = "Write a reply",
  onReply,
  submitLabel = "Reply",
  tools,
  autoFocus,
  className,
}: CommentReplyFormProps): ReactElement {
  const [text, setText] = useState("");
  return (
    <form
      data-slot="comment-reply-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (!text.trim()) return;
        onReply(text.trim());
        setText("");
      }}
      className={cn(
        fieldBox,
        "overflow-hidden has-[textarea:focus]:border-ring has-[textarea:focus]:outline-1 has-[textarea:focus]:outline-ring",
        className,
      )}
    >
      <textarea
        data-slot="comment-reply-input"
        aria-label={placeholder}
        placeholder={placeholder}
        // oxlint-disable-next-line jsx-a11y/no-autofocus
        autoFocus={autoFocus}
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="block min-h-20 w-full resize-y bg-transparent px-[11px] py-[9px] leading-normal outline-none placeholder:text-placeholder"
      />
      <div data-slot="comment-reply-footer" className="flex items-center gap-2 border-t border-border py-[5px] pr-[7px] pl-[7px]">
        {tools}
        <Button type="submit" size="sm" className="ml-auto">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

export interface CommentRepliesProps extends Omit<WithClassName<Collapsible.Root.Props>, "children"> {
  /** The replies, each a Comment. */
  children: ReactNode;
  /** The text of the button while the replies are hidden. */
  showLabel?: ReactNode;
  /** The text of the button while the replies show. */
  hideLabel?: ReactNode;
}

/** The replies to a comment, hidden until people ask for them. */
export function CommentReplies({
  children,
  showLabel = "Show replies",
  hideLabel = "Hide replies",
  className,
  ...props
}: CommentRepliesProps): ReactElement {
  return (
    <Collapsible.Root data-slot="comment-replies" {...props} className={cn("w-full", className)}>
      <Collapsible.Trigger
        data-slot="comment-replies-trigger"
        className={cn(actionStyle, "group/replies -mx-1 text-sm leading-tight")}
      >
        <CaretDownIcon
          aria-hidden
          size={20}
          className="transition-transform group-data-panel-open/replies:rotate-180 motion-reduce:transition-none"
        />
        <span className="group-data-panel-open/replies:hidden">{showLabel}</span>
        <span className="hidden group-data-panel-open/replies:inline">{hideLabel}</span>
      </Collapsible.Trigger>
      <Collapsible.Panel data-slot="comment-replies-panel" className="flex flex-col gap-6 pt-4">{children}</Collapsible.Panel>
    </Collapsible.Root>
  );
}
