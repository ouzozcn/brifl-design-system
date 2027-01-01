"use client";

import { CaretDoubleLeftIcon, CaretDoubleRightIcon, CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { createContext, type ReactElement, type ReactNode, use, useEffect, useMemo, useRef, useState } from "react";
import { DayPicker, type DayButtonProps, type Matcher, type MonthCaptionProps, useDayPicker } from "react-day-picker";

import { focusRing, forcedSelected } from "../../lib/styles";

export interface DateRange {
  from: Date;
  /** Not there yet while people have only chosen the start. */
  to?: Date;
}

export interface CalendarLabels {
  previousYear: string;
  previousMonth: string;
  nextMonth: string;
  nextYear: string;
}

const defaultLabels: CalendarLabels = {
  previousYear: "Previous year",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  nextYear: "Next year",
};

export interface CalendarSharedProps {
  /** The first day that can be chosen. */
  min?: Date;
  /** The last day that can be chosen. */
  max?: Date;
  /** Returns true for days that cannot be chosen. */
  isDateDisabled?: (date: Date) => boolean;
  /** The month to show first. By default that of the chosen date, or today. */
  defaultMonth?: Date;
  /** 0 for Sunday, 1 for Monday. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** Writes the names of months and days, such as "tr-TR". */
  locale?: string;
  /** Names the buttons that change the month and year, for other languages. */
  labels?: CalendarLabels;
}

export interface CalendarSingleProps extends CalendarSharedProps {
  mode?: "single";
  value?: Date | null;
  defaultValue?: Date;
  onValueChange?: (value: Date) => void;
  autoFocus?: boolean;
  className?: string;
}

export interface CalendarRangeProps extends CalendarSharedProps {
  mode: "range";
  value?: DateRange | null;
  defaultValue?: DateRange;
  onValueChange?: (value: DateRange) => void;
  autoFocus?: boolean;
  className?: string;
}

export type CalendarProps = CalendarSingleProps | CalendarRangeProps;

const YearLabelsContext = createContext(defaultLabels);

const classNames = {
  months: "relative",
  month_grid: "w-full border-collapse",
  weekday: "h-9 text-xs font-normal text-muted-foreground",
  day: "h-9 pointer-coarse:h-11 bg-clip-padding border-y-2 border-transparent p-0 text-center text-sm",
  // The days in between form one bar per week.
  range_middle: "bg-accent-strong",
  range_start: "not-[.range-end]:bg-linear-to-r from-transparent from-50% to-accent-strong to-50%",
  range_end: "range-end not-[.range-start]:bg-linear-to-l from-transparent from-50% to-accent-strong to-50%",
  outside: "text-placeholder",
  disabled: "text-disabled-foreground",
};

const components = { MonthCaption, DayButton };

function MonthCaption({ calendarMonth }: MonthCaptionProps) {
  const { goToMonth, previousMonth, nextMonth, formatters } = useDayPicker();
  const labels = use(YearLabelsContext);
  const moveYear = (years: number) => {
    const { date } = calendarMonth;
    // DayPicker stops at the first and last month by itself.
    goToMonth(new Date(date.getFullYear() + years, date.getMonth(), 1));
  };
  return (
    <div className="flex h-9 items-center">
      <CaptionButton label={labels.previousYear} onClick={previousMonth && (() => moveYear(-1))}>
        <CaretDoubleLeftIcon aria-hidden size={16} weight="bold" />
      </CaptionButton>
      <CaptionButton label={labels.previousMonth} onClick={previousMonth && (() => goToMonth(previousMonth))}>
        <CaretLeftIcon aria-hidden size={16} weight="bold" />
      </CaptionButton>
      <span aria-live="polite" className="flex-1 text-center text-sm leading-tight font-medium">
        {formatters.formatCaption(calendarMonth.date)}
      </span>
      <CaptionButton label={labels.nextMonth} onClick={nextMonth && (() => goToMonth(nextMonth))}>
        <CaretRightIcon aria-hidden size={16} weight="bold" />
      </CaptionButton>
      <CaptionButton label={labels.nextYear} onClick={nextMonth && (() => moveYear(1))}>
        <CaretDoubleRightIcon aria-hidden size={16} weight="bold" />
      </CaptionButton>
    </div>
  );
}

function CaptionButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: (() => void) | undefined;
  children: ReactNode;
}) {
  return (
    <button
      data-slot="calendar-navigation"
      type="button"
      aria-label={label}
      aria-disabled={!onClick || undefined}
      onClick={onClick}
      className={cn(
        "relative flex size-8 cursor-pointer after:absolute after:inset-0 pointer-coarse:after:-inset-y-1.5 items-center justify-center rounded-sm text-placeholder hover:bg-accent hover:text-foreground",
        "aria-disabled:cursor-not-allowed aria-disabled:bg-transparent aria-disabled:text-disabled-foreground",
        focusRing,
        "outline-offset-0",
      )}
    >
      {children}
    </button>
  );
}

function DayButton({ day, modifiers, ...props }: DayButtonProps) {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (modifiers.focused) button.current?.focus();
  }, [modifiers.focused]);
  const middle = modifiers.range_middle;
  return (
    <button
      data-slot="calendar-day"
      ref={button}
      {...props}
      data-day={day.isoDate}
      className={cn(
        "relative inline-flex h-8 min-w-8 cursor-pointer after:absolute after:-inset-x-1 after:-inset-y-0.5 pointer-coarse:h-9 pointer-coarse:min-w-9 pointer-coarse:after:-inset-y-1 items-center justify-center rounded-md tabular-nums",
        "disabled:cursor-not-allowed",
        focusRing,
        "outline-offset-0",
        modifiers.today && "font-semibold underline underline-offset-3",
        modifiers.selected && forcedSelected,
        modifiers.selected && !middle ? "bg-primary text-primary-foreground" : "not-disabled:hover:bg-accent-strong",
      )}
    />
  );
}

function clampToday(min: Date | undefined, max: Date | undefined) {
  const today = new Date();
  if (min && today < min) return min;
  if (max && today > max) return max;
  return today;
}

/** One month of days, to choose a date or, with `mode="range"`, a start and an end. */
export function Calendar(props: CalendarProps): ReactElement {
  const {
    min,
    max,
    isDateDisabled,
    defaultMonth,
    weekStartsOn = 0,
    locale = "en-US",
    labels = defaultLabels,
    autoFocus,
    className,
  } = props;
  const [ownValue, setOwnValue] = useState<Date | DateRange | null>(props.defaultValue ?? null);
  const value = props.value === undefined ? ownValue : props.value;
  const range = value === null || value instanceof Date ? undefined : value;
  const single = value instanceof Date ? value : undefined;

  const format = useMemo(() => {
    const month = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
    const weekday = new Intl.DateTimeFormat(locale, { weekday: "short" });
    const longWeekday = new Intl.DateTimeFormat(locale, { weekday: "long" });
    const day = new Intl.DateTimeFormat(locale, { dateStyle: "full" });
    return { month, weekday, longWeekday, day };
  }, [locale]);

  const disabled: Matcher[] = [];
  if (min) disabled.push({ before: min });
  if (max) disabled.push({ after: max });
  if (isDateDisabled) disabled.push(isDateDisabled);

  const shared = {
    components,
    hideNavigation: true,
    showOutsideDays: true,
    autoFocus,
    disabled,
    startMonth: min,
    endMonth: max,
    defaultMonth: defaultMonth ?? single ?? range?.from ?? clampToday(min, max),
    weekStartsOn,
    labels: {
      labelPrevious: () => labels.previousMonth,
      labelNext: () => labels.nextMonth,
      labelGrid: (date: Date) => format.month.format(date),
      labelWeekday: (date: Date) => format.longWeekday.format(date),
      labelDayButton: (date: Date) => format.day.format(date),
    },
    formatters: {
      formatCaption: (date: Date) => format.month.format(date),
      formatWeekdayName: (date: Date) => format.weekday.format(date).slice(0, 2),
    },
    classNames,
  };

  return (
    <div data-slot="calendar" className={cn("w-72 max-w-full font-brifl text-foreground", className)}>
      <YearLabelsContext value={labels}>
        {props.mode === "range" ? (
          <DayPicker
            {...shared}
            mode="range"
            selected={range && { from: range.from, to: range.to ?? range.from }}
            onSelect={(_, day) => {
              // The first day starts a new range. The second ends it, or starts it when it is the earlier one.
              const next =
                !range || range.to ? { from: day } : day < range.from ? { from: day, to: range.from } : { from: range.from, to: day };
              setOwnValue(next);
              props.onValueChange?.(next);
            }}
          />
        ) : (
          <DayPicker
            {...shared}
            mode="single"
            required
            selected={single}
            onSelect={(day) => {
              setOwnValue(day);
              props.onValueChange?.(day);
            }}
          />
        )}
      </YearLabelsContext>
    </div>
  );
}
