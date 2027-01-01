"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { ClockIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { type ReactElement, useState } from "react";

import { Picker } from "../../lib/picker";
import { focusRing } from "../../lib/styles";

export interface TimePickerProps {
  /** The time in 24 hours, such as "15:40". */
  value?: string | null;
  defaultValue?: string;
  /** Called with the time in 24 hours, once both the hour and the minute are chosen. */
  onValueChange?: (value: string) => void;
  placeholder?: string;
  /** Shows AM and PM. Set it to `false` for 24 hours. */
  hour12?: boolean;
  /** Minutes between two options, such as 5 or 15. */
  minuteStep?: number;
  /** Identifies the value when a form is sent. */
  name?: string;
  disabled?: boolean;
  id?: string;
  "aria-label"?: string;
  /** Names the columns for screen readers. */
  labels?: { hour: string; minute: string; period: string };
  className?: string;
}

const defaultLabels = { hour: "Hour", minute: "Minute", period: "AM or PM" };
const pad = (part: number) => String(part).padStart(2, "0");

interface Parts {
  hour?: number;
  minute?: number;
}

function parse(value: string | null | undefined): Parts {
  const match = /^(\d{1,2}):(\d{2})/.exec(value ?? "");
  return match ? { hour: Number(match[1]), minute: Number(match[2]) } : {};
}

/** Chooses a time from columns of hours and minutes. */
export function TimePicker({
  value: valueProp,
  defaultValue,
  onValueChange,
  placeholder = "Select Time",
  hour12 = true,
  minuteStep = 1,
  name,
  disabled,
  id,
  "aria-label": label,
  labels = defaultLabels,
  className,
}: TimePickerProps): ReactElement {
  const [ownValue, setOwnValue] = useState<string | null>(defaultValue ?? null);
  const value = valueProp === undefined ? ownValue : valueProp;
  // Holds an hour or minute while the other is still missing.
  const [draft, setDraft] = useState<Parts & { afternoon?: boolean }>({});
  const { hour = draft.hour, minute = draft.minute } = parse(value);
  const afternoon = hour === undefined ? (draft.afternoon ?? false) : hour >= 12;

  const change = (next: Parts & { afternoon?: boolean }) => {
    const parts = { hour, minute, ...next };
    setDraft({ ...parts, afternoon: next.afternoon ?? afternoon });
    if (parts.hour === undefined || parts.minute === undefined) return;
    const time = `${pad(parts.hour)}:${pad(parts.minute)}`;
    setOwnValue(time);
    onValueChange?.(time);
  };

  const text = value && hour !== undefined && minute !== undefined ? formatTime(hour, minute, hour12) : placeholder;
  const minutes = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, index) => index * minuteStep);
  const hours = Array.from({ length: hour12 ? 12 : 24 }, (_, index) => index);

  return (
    <Picker
      onOpenChange={() => setDraft({})}
      slot="time-picker"
      icon={<ClockIcon aria-hidden />}
      text={<span className={cn("truncate", !value && "text-placeholder")}>{text}</span>}
      formValue={value ?? ""}
      name={name}
      disabled={disabled}
      id={id}
      aria-label={label}
      popupLabel={placeholder}
      popupClassName="flex h-58 w-(--anchor-width) divide-x divide-border overflow-hidden p-0"
      className={cn("w-45", className)}
    >
        <Column
          label={labels.hour}
          value={hour === undefined ? undefined : hour12 ? hour % 12 : hour}
          options={hours.map((option) => ({ value: option, label: pad(hour12 && option === 0 ? 12 : option) }))}
          onValueChange={(next) => change({ hour: hour12 && afternoon ? next + 12 : next })}
        />
        <Column
          label={labels.minute}
          value={minute}
          options={minutes.map((option) => ({ value: option, label: pad(option) }))}
          onValueChange={(next) => change({ minute: next })}
        />
        {hour12 && (
          <Column
            label={labels.period}
            value={hour === undefined && draft.afternoon === undefined ? undefined : Number(afternoon)}
            options={[
              { value: 0, label: "AM" },
              { value: 1, label: "PM" },
            ]}
            onValueChange={(next) =>
              change({
                afternoon: next === 1,
                hour: hour === undefined ? undefined : (hour % 12) + (next === 1 ? 12 : 0),
              })
            }
          />
        )}
    </Picker>
  );
}

function formatTime(hour: number, minute: number, hour12: boolean) {
  if (!hour12) return `${pad(hour)}:${pad(minute)}`;
  return `${pad(hour % 12 || 12)}:${pad(minute)} ${hour < 12 ? "AM" : "PM"}`;
}

function Column({
  label,
  value,
  options,
  onValueChange,
}: {
  label: string;
  value: number | undefined;
  options: { value: number; label: string }[];
  onValueChange: (value: number) => void;
}) {
  return (
    <RadioGroup
      aria-label={label}
      // `null` means nothing is chosen. `undefined` would hand the state to Base UI.
      value={(value ?? null) as number}
      onValueChange={onValueChange}
      ref={scrollToChosen}
      data-slot="time-picker-column"
      className="flex flex-1 flex-col items-center gap-0 overflow-y-auto overscroll-contain py-1 [scrollbar-color:var(--disabled-foreground)_var(--border)] [scrollbar-width:thin]"
    >
      {options.map((option) => (
        <Radio.Root
          data-slot="time-picker-option"
          key={option.value}
          value={option.value}
          className={cn(
            "flex h-8 min-w-10 pointer-coarse:h-11 shrink-0 cursor-pointer items-center justify-center rounded-sm px-2 text-sm tabular-nums select-none",
            "not-data-checked:hover:bg-accent-strong data-checked:bg-primary data-checked:text-primary-foreground",
            "forced-colors:data-checked:bg-[Highlight] forced-colors:data-checked:text-[HighlightText] forced-colors:data-checked:forced-color-adjust-none",
            focusRing,
            "-outline-offset-2 data-checked:focus-visible:outline-primary-foreground",
          )}
        >
          {option.label}
        </Radio.Root>
      ))}
    </RadioGroup>
  );
}

/** Runs once, when the popup opens. */
function scrollToChosen(column: HTMLElement | null) {
  const chosen = column?.querySelector<HTMLElement>("[data-checked]");
  if (column && chosen) column.scrollTop = chosen.offsetTop - column.offsetTop - (column.clientHeight - chosen.offsetHeight) / 2;
}
