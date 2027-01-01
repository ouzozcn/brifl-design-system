"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { SmileyIcon, SmileyMehIcon, SmileySadIcon, StarIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { type ReactElement, type ReactNode, useState } from "react";

import { focusRing } from "../../lib/styles";

interface SharedProps {
  "aria-label"?: string;
  "aria-labelledby"?: string;
  /** Identifies the value when a form is sent. */
  name?: string;
  disabled?: boolean;
  /** Shows a rating that people cannot change. */
  readOnly?: boolean;
  required?: boolean;
  className?: string;
}

function RatingGroup<Value>({
  value,
  onHover,
  className,
  children,
  ...props
}: Omit<SharedProps, "className"> & {
  value: Value | null;
  onValueChange: (value: Value) => void;
  onHover: (value: undefined) => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <RadioGroup
      {...props}
      // `null` means not rated. `undefined` would hand the state to Base UI.
      value={value as Value}
      onMouseLeave={() => onHover(undefined)}
      // The gap belongs to the options, so the pointer never falls between two.
      className={cn("-mx-1 flex w-fit", className)}
    >
      {children}
    </RadioGroup>
  );
}

const option = cn(
  "flex cursor-pointer rounded-sm px-1 pointer-coarse:px-1.5 pointer-coarse:py-2.5 transition-colors motion-reduce:transition-none [&_svg]:size-6",
  "data-disabled:cursor-not-allowed data-readonly:cursor-default",
  focusRing,
  "outline-offset-0",
);

export interface RatingProps extends SharedProps {
  /** The chosen number of stars. `null` or 0 means not rated yet. */
  value?: number | null;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** How many stars there are. */
  max?: number;
  /** Names each star for screen readers. */
  getLabel?: (value: number) => string;
}

/** Stars for quick feedback. */
export function Rating({
  value: valueProp,
  defaultValue,
  onValueChange,
  max = 5,
  getLabel = (stars) => (stars === 1 ? "1 star" : `${stars} stars`),
  className,
  ...props
}: RatingProps): ReactElement {
  const [ownValue, setOwnValue] = useState(defaultValue);
  const [hovered, setHovered] = useState<number>();
  const value = (valueProp === undefined ? ownValue : valueProp) || 0;
  const locked = props.disabled || props.readOnly;
  return (
    <RatingGroup
      {...props}
      data-slot="rating"
      value={value || null}
      onValueChange={(next) => {
        setOwnValue(next);
        setHovered(undefined);
        onValueChange?.(next);
      }}
      onHover={setHovered}
      className={className}
    >
      {Array.from({ length: max }, (_, index) => index + 1).map((star) => {
        const lit = star <= (hovered ?? value);
        return (
          <Radio.Root
            data-slot="rating-option"
            key={star}
            value={star}
            aria-label={getLabel(star)}
            onMouseEnter={locked ? undefined : () => setHovered(star)}
            className={cn(
              option,
              lit ? "text-brifl-amber data-disabled:opacity-60" : "text-input data-disabled:text-border",
            )}
          >
            <StarIcon aria-hidden weight={lit && hovered === undefined ? "fill" : "regular"} />
          </Radio.Root>
        );
      })}
    </RatingGroup>
  );
}

export type EmojiRatingValue = "dislike" | "neutral" | "like";

const emojis = [
  { value: "dislike", Icon: SmileySadIcon, on: "text-destructive-strong", hover: "hover:text-destructive-strong" },
  { value: "neutral", Icon: SmileyMehIcon, on: "text-warning-strong", hover: "hover:text-warning-strong" },
  { value: "like", Icon: SmileyIcon, on: "text-success-strong", hover: "hover:text-success-strong" },
] as const;

const emojiLabels: Record<EmojiRatingValue, string> = { dislike: "Dislike", neutral: "Neutral", like: "Like" };

export interface EmojiRatingProps extends SharedProps {
  value?: EmojiRatingValue | null;
  defaultValue?: EmojiRatingValue;
  onValueChange?: (value: EmojiRatingValue) => void;
  /** Names the three faces for screen readers. */
  labels?: Record<EmojiRatingValue, string>;
}

/** Three faces, for when stars would ask too much. */
export function EmojiRating({
  value: valueProp,
  defaultValue,
  onValueChange,
  labels = emojiLabels,
  className,
  ...props
}: EmojiRatingProps): ReactElement {
  const [ownValue, setOwnValue] = useState(defaultValue);
  const value = (valueProp === undefined ? ownValue : valueProp) ?? null;
  const locked = props.disabled || props.readOnly;
  return (
    <RatingGroup<EmojiRatingValue>
      {...props}
      data-slot="emoji-rating"
      value={value}
      onValueChange={(next) => {
        setOwnValue(next);
        onValueChange?.(next);
      }}
      onHover={() => {}}
      className={className}
    >
      {emojis.map((emoji) => (
        <Radio.Root
          data-slot="rating-option"
          key={emoji.value}
          value={emoji.value}
          aria-label={labels[emoji.value]}
          className={cn(
            option,
            value === emoji.value
              ? [emoji.on, "data-disabled:opacity-60"]
              : [props.disabled ? "text-disabled-foreground" : "text-input", !locked && emoji.hover],
          )}
        >
          <emoji.Icon aria-hidden weight={value === emoji.value ? "fill" : "regular"} />
        </Radio.Root>
      ))}
    </RatingGroup>
  );
}
