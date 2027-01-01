"use client";

import { ArrowUpIcon, StopIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { type ComponentProps, type KeyboardEvent, type ReactElement, type ReactNode, useState } from "react";

import { fieldBox } from "../../lib/styles";
import { IconButton } from "../button";

export interface PromptInputProps
  extends Omit<ComponentProps<"textarea">, "value" | "defaultValue" | "onSubmit" | "children"> {
  /** Names the field for screen readers. A placeholder is not enough, because it goes away. */
  "aria-label": string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called with the text when people press Enter or the send button. The field is empty again afterwards. */
  onSend: (text: string) => void;
  /** A reply is being written. The send button becomes a stop button, and people can already type the next message. */
  running?: boolean;
  /** Called when people press the stop button. */
  onStop?: () => void;
  /** An AttachmentList above the text. With files, people can send without typing. */
  attachments?: ReactNode;
  /** Small buttons below the text, for example to attach a file or choose a model. */
  tools?: ReactNode;
  /** Names the send button. */
  sendLabel?: string;
  /** Names the stop button. */
  stopLabel?: string;
}

/** Puts the cursor back in the text after a button was used. */
function focusField(form: HTMLFormElement | null) {
  form?.querySelector("textarea")?.focus();
}

/** Where people write to an assistant. It grows with the text. Enter sends, and Shift and Enter start a new line. */
export function PromptInput({
  value,
  defaultValue = "",
  onValueChange,
  onSend,
  running = false,
  onStop,
  attachments,
  tools,
  sendLabel = "Send",
  stopLabel = "Stop",
  disabled,
  className,
  onKeyDown,
  ...props
}: PromptInputProps): ReactElement {
  const [ownText, setOwnText] = useState(defaultValue);
  const text = value ?? ownText;
  const canSend = !disabled && !running && (text.trim() !== "" || Boolean(attachments));

  function change(next: string) {
    setOwnText(next);
    onValueChange?.(next);
  }

  function send() {
    if (!canSend) return;
    onSend(text.trim());
    change("");
  }

  function sendOnEnter(event: KeyboardEvent<HTMLTextAreaElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.key !== "Enter" || event.shiftKey) return;
    // Enter also confirms a word in Japanese, Chinese and Korean keyboards, and is the only new line on a phone.
    if (event.nativeEvent.isComposing || matchMedia("(pointer: coarse)").matches) return;
    event.preventDefault();
    send();
  }

  return (
    <form
      data-slot="prompt-input"
      onSubmit={(event) => {
        event.preventDefault();
        send();
        focusField(event.currentTarget);
      }}
      className={cn(
        fieldBox,
        "flex flex-col rounded-xl shadow-raised not-focus-within:hover:border-foreground/70",
        "has-[textarea:focus]:border-ring has-[textarea:focus]:outline-1 has-[textarea:focus]:outline-ring",
        disabled && "border-border bg-disabled",
        className,
      )}
    >
      {attachments && <div data-slot="prompt-input-attachments" className="px-[11px] pt-[11px]">{attachments}</div>}
      <textarea
        data-slot="prompt-input-field"
        rows={1}
        {...props}
        disabled={disabled}
        value={text}
        onChange={(event) => change(event.target.value)}
        onKeyDown={sendOnEnter}
        className="block field-sizing-content max-h-60 min-h-12 w-full resize-none overflow-y-auto bg-transparent px-[15px] pt-[13px] pb-2 leading-normal outline-none [scrollbar-width:thin] placeholder:text-placeholder disabled:cursor-not-allowed"
      />
      <div data-slot="prompt-input-bar" className="flex items-center gap-1 px-[7px] pb-[7px]">
        {tools}
        {running ? (
          <IconButton key="stop" size="sm" variant="secondary" aria-label={stopLabel} className="ml-auto" onClick={(event) => {
            onStop?.();
            focusField(event.currentTarget.form);
          }}>
            <StopIcon aria-hidden weight="fill" />
          </IconButton>
        ) : (
          <IconButton key="send" type="submit" size="sm" aria-label={sendLabel} disabled={!canSend} className="ml-auto">
            <ArrowUpIcon aria-hidden weight="bold" />
          </IconButton>
        )}
      </div>
    </form>
  );
}
