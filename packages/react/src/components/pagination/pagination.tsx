"use client";

import { ArrowRightIcon, CaretLeftIcon, CaretRightIcon, DotsThreeIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import {
  type ComponentProps,
  createContext,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  use,
  useId,
  useMemo,
  useState,
} from "react";

import { focusRing, forcedSelected } from "../../lib/styles";
import { IconButton } from "../button";
import { Input } from "../input";
import { Select, SelectContent, SelectItem, SelectTrigger } from "../select";

interface PaginationState {
  count: number;
  disabled: boolean;
  goTo: (page: number) => void;
}

const PaginationContext = createContext<PaginationState>({ count: 1, disabled: false, goTo: () => {} });

export interface PaginationProps extends Omit<ComponentProps<"nav">, "onChange"> {
  /** How many pages there are. */
  count: number;
  /** The current page, starting at 1. */
  page?: number;
  /** The page to start on, when the component keeps the page itself. */
  defaultPage?: number;
  /** Called with the new page number. */
  onPageChange?: (page: number) => void;
  /** Makes each page a link, for pages that have their own address. */
  getHref?: (page: number) => string;
  disabled?: boolean;
  /** Names the button to the previous page. */
  previousLabel?: string;
  /** Names the button to the next page. */
  nextLabel?: string;
  /** Names the button of each page for screen readers. */
  getPageLabel?: (page: number) => string;
  /** PaginationPageSize or PaginationJumper, shown after the pages. */
  children?: ReactNode;
}

/** Divides a long list into pages. Past seven pages, the ones in between turn into dots. */
export function Pagination({
  count,
  page: pageProp,
  defaultPage = 1,
  onPageChange,
  getHref,
  disabled = false,
  previousLabel = "Previous page",
  nextLabel = "Next page",
  getPageLabel = (page) => `Page ${page}`,
  className,
  children,
  ...props
}: PaginationProps): ReactElement {
  const [ownPage, setOwnPage] = useState(defaultPage);
  const page = Math.min(Math.max(pageProp ?? ownPage, 1), Math.max(count, 1));
  const goTo = (next: number) => {
    const target = Math.min(Math.max(next, 1), Math.max(count, 1));
    if (target === page) return;
    setOwnPage(target);
    onPageChange?.(target);
  };
  const state = { count, disabled, goTo };

  const link = (target: number, label: string, content: ReactNode, current = false) => (
    <PageButton
      label={label}
      current={current}
      disabled={disabled || target < 1 || target > count}
      href={getHref?.(target)}
      onSelect={() => goTo(target)}
    >
      {content}
    </PageButton>
  );

  return (
    <nav
      aria-label="Pagination"
      data-slot="pagination"
      {...props}
      className={cn("flex flex-wrap items-center gap-2 font-brifl text-sm leading-tight", className)}
    >
      <ul data-slot="pagination-list" className="flex flex-wrap items-center sm:gap-1">
        <li>{link(page - 1, previousLabel, <CaretLeftIcon aria-hidden size={16} weight="bold" />)}</li>
        {getPages(page, count).map((entry) => (
          <li key={entry}>
            {typeof entry === "number" ? (
              link(entry, getPageLabel(entry), entry, entry === page)
            ) : (
              <span className="flex h-8 w-6 items-center justify-center text-foreground sm:w-8">
                <DotsThreeIcon aria-hidden size={20} weight="bold" />
              </span>
            )}
          </li>
        ))}
        <li>{link(page + 1, nextLabel, <CaretRightIcon aria-hidden size={16} weight="bold" />)}</li>
      </ul>
      <PaginationContext value={state}>{children}</PaginationContext>
    </nav>
  );
}

function PageButton({
  label,
  current,
  disabled,
  href,
  onSelect,
  children,
}: {
  label: string;
  current: boolean;
  disabled: boolean;
  href?: string;
  onSelect: () => void;
  children: ReactNode;
}) {
  const shared = {
    "data-slot": "pagination-page",
    "aria-label": label,
    "aria-current": current ? ("page" as const) : undefined,
    className: cn(
      "relative flex h-8 min-w-8 items-center pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.5 justify-center rounded-md border border-transparent px-1 text-foreground tabular-nums select-none",
      "transition-colors motion-reduce:transition-none",
      focusRing,
      disabled ? "cursor-not-allowed text-disabled-foreground" : "cursor-pointer hover:bg-muted",
      current && !disabled && ["border-primary bg-accent-strong font-medium text-accent-foreground", forcedSelected],
    ),
  };
  if (href !== undefined && !disabled) {
    const onClick = (event: MouseEvent) => {
      // A click that opens another tab leaves this page where it is.
      if (!event.metaKey && !event.ctrlKey && !event.shiftKey) onSelect();
    };
    return (
      <a href={href} onClick={onClick} {...shared}>
        {children}
      </a>
    );
  }
  // Stays focusable, so that reaching the last page does not drop the keyboard focus.
  return (
    <button type="button" aria-disabled={disabled || undefined} onClick={disabled ? undefined : onSelect} {...shared}>
      {children}
    </button>
  );
}

/** The pages to show. Dots stand for the pages in between, and there are never more than seven entries. */
function getPages(page: number, count: number): (number | "start-dots" | "end-dots")[] {
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index);
  if (count <= 7) return range(1, Math.max(count, 1));
  if (page <= 4) return [...range(1, 5), "end-dots", count];
  if (page >= count - 3) return [1, "start-dots", ...range(count - 4, count)];
  return [1, "start-dots", ...range(page - 1, page + 1), "end-dots", count];
}

export interface PaginationPageSizeProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (size: number) => void;
  /** The numbers of rows to choose from. */
  options?: readonly number[];
  /** Writes each option. */
  getLabel?: (size: number) => string;
  "aria-label"?: string;
  className?: string;
}

/** Chooses how many rows a page has. */
export function PaginationPageSize({
  value,
  defaultValue,
  onValueChange,
  options = [10, 20, 50, 100],
  getLabel = (size) => `${size} / page`,
  "aria-label": label = "Rows per page",
  className,
}: PaginationPageSizeProps): ReactElement {
  const { disabled } = use(PaginationContext);
  const items = useMemo(() => options.map((size) => ({ value: size, label: getLabel(size) })), [options, getLabel]);
  return (
    <Select
      items={items}
      value={value}
      defaultValue={value === undefined ? (defaultValue ?? options[0]) : undefined}
      onValueChange={(size) => size !== null && onValueChange?.(size)}
      disabled={disabled}
    >
      <SelectTrigger
        aria-label={label}
        className={cn("h-8 w-auto gap-2 pointer-coarse:h-10 border-border px-2 [&_svg]:size-4", className)}
      />
      <SelectContent align="end">
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export interface PaginationJumperProps {
  /** The text before the field. */
  before?: ReactNode;
  /** The text after the field. */
  after?: ReactNode;
  /** Names the button that goes to the page. */
  goLabel?: string;
  className?: string;
}

/** Goes to the page that people type, with Enter or the button. Number pads on phones have no Enter key. */
export function PaginationJumper({
  before = "Go to",
  after = "page",
  goLabel = "Go",
  className,
}: PaginationJumperProps): ReactElement {
  const { count, disabled, goTo } = use(PaginationContext);
  const [text, setText] = useState("");
  const id = useId();
  const jump = () => {
    const page = Number.parseInt(text, 10);
    if (!Number.isNaN(page)) goTo(page);
    setText("");
  };
  return (
    <div
      data-slot="pagination-jumper"
      className={cn("flex items-center gap-2 text-foreground", className)}
    >
      <span id={`${id}-before`}>{before}</span>
      <Input
        inputMode="numeric"
        autoComplete="off"
        aria-labelledby={`${id}-before ${id}-after`}
        maxLength={String(count).length}
        disabled={disabled}
        value={text}
        onValueChange={(next) => setText(next.replaceAll(/\D/g, ""))}
        onKeyDown={(event: KeyboardEvent) => {
          if (event.key !== "Enter") return;
          event.preventDefault();
          jump();
        }}
        className="h-8 w-12 px-1 text-center pointer-coarse:h-10"
      />
      <span id={`${id}-after`}>{after}</span>
      <IconButton type="button" variant="secondary" size="sm" aria-label={goLabel} disabled={disabled} onClick={jump}>
        <ArrowRightIcon aria-hidden />
      </IconButton>
    </div>
  );
}
