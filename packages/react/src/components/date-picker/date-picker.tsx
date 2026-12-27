"use client";

import { ArrowRightIcon, CalendarDotsIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { type ReactElement, type ReactNode, useMemo, useState } from "react";

import { Picker } from "../../lib/picker";
import { Calendar, type CalendarSharedProps, type DateRange } from "../calendar";

interface DateFieldProps extends CalendarSharedProps {
  /** Identifies the value when a form is sent. Dates are written as 2021-12-06. */
  name?: string;
  disabled?: boolean;
  id?: string;
  "aria-label"?: string;
  /** How dates are written in the field. */
  format?: Intl.DateTimeFormatOptions;
  className?: string;
}

const defaultFormat: Intl.DateTimeFormatOptions = { year: "numeric", month: "2-digit", day: "2-digit" };

/** 2021-12-06, in local time. */
function toIso(date: Date | undefined) {
  if (!date) return "";
  const pad = (part: number, length = 2) => String(part).padStart(length, "0");
  return `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export interface DatePickerProps extends DateFieldProps {
  value?: Date | null;
  defaultValue?: Date;
  onValueChange?: (value: Date) => void;
  placeholder?: string;
}

/** Chooses one date from a calendar. */
export function DatePicker({
  value: valueProp,
  defaultValue,
  onValueChange,
  placeholder = "Select Date",
  name,
  disabled,
  id,
  "aria-label": label,
  format = defaultFormat,
  className,
  ...calendar
}: DatePickerProps): ReactElement {
  const [open, setOpen] = useState(false);
  const [ownValue, setOwnValue] = useState<Date | null>(defaultValue ?? null);
  const value = valueProp === undefined ? ownValue : valueProp;
  const formatter = useMemo(
    () => new Intl.DateTimeFormat(calendar.locale ?? "en-US", format),
    [calendar.locale, format],
  );
  return (
    <Picker
      open={open}
      onOpenChange={setOpen}
      formValue={toIso(value ?? undefined)}
      slot="date-picker"
      icon={<CalendarDotsIcon aria-hidden />}
      text={<PickerText filled={value !== null}>{value ? formatter.format(value) : placeholder}</PickerText>}
      popupLabel={placeholder}
      popupClassName="p-[11px]"
      name={name}
      disabled={disabled}
      id={id}
      aria-label={label}
      className={cn("w-65", className)}
    >
      <Calendar
        {...calendar}
        // The popup just opened, so the keyboard belongs in it.
        // oxlint-disable-next-line jsx-a11y/no-autofocus
        autoFocus
        value={value}
        onValueChange={(next) => {
          setOwnValue(next);
          onValueChange?.(next);
          setOpen(false);
        }}
      />
    </Picker>
  );
}

export interface DateRangePickerProps extends DateFieldProps {
  value?: DateRange | null;
  defaultValue?: DateRange;
  /** Called after each of the two choices. `to` is missing after the first. */
  onValueChange?: (value: DateRange) => void;
  /** Shown until a start is chosen. */
  startPlaceholder?: string;
  /** Shown until an end is chosen. */
  endPlaceholder?: string;
}

/** Chooses a start and an end date from one calendar. */
export function DateRangePicker({
  value: valueProp,
  defaultValue,
  onValueChange,
  startPlaceholder = "Start Date",
  endPlaceholder = "End Date",
  name,
  disabled,
  id,
  "aria-label": label,
  format = defaultFormat,
  className,
  ...calendar
}: DateRangePickerProps): ReactElement {
  const [open, setOpen] = useState(false);
  const [ownValue, setOwnValue] = useState<DateRange | null>(defaultValue ?? null);
  const value = valueProp === undefined ? ownValue : valueProp;
  const formatter = useMemo(
    () => new Intl.DateTimeFormat(calendar.locale ?? "en-US", format),
    [calendar.locale, format],
  );
  const start = value ? formatter.format(value.from) : startPlaceholder;
  const end = value?.to ? formatter.format(value.to) : endPlaceholder;
  return (
    <Picker
      open={open}
      onOpenChange={setOpen}
      formValue={value?.to ? `${toIso(value.from)}/${toIso(value.to)}` : ""}
      slot="date-range-picker"
      icon={<CalendarDotsIcon aria-hidden />}
      text={
        <>
          <PickerText filled={value !== null}>{start}</PickerText>
          <ArrowRightIcon aria-hidden weight="bold" className="size-3! text-placeholder" />
          <PickerText filled={value?.to !== undefined}>{end}</PickerText>
        </>
      }
      popupLabel={`${startPlaceholder}, ${endPlaceholder}`}
      popupClassName="p-[11px]"
      name={name}
      disabled={disabled}
      id={id}
      aria-label={label}
      className={cn("w-70", className)}
    >
      <Calendar
        {...calendar}
        mode="range"
        // The popup just opened, so the keyboard belongs in it.
        // oxlint-disable-next-line jsx-a11y/no-autofocus
        autoFocus
        className="w-72"
        value={value}
        onValueChange={(next) => {
          setOwnValue(next);
          onValueChange?.(next);
          if (next.to) setOpen(false);
        }}
      />
    </Picker>
  );
}

function PickerText({ filled, children }: { filled: boolean; children: ReactNode }) {
  return <span className={cn("truncate", !filled && "text-placeholder")}>{children}</span>;
}
