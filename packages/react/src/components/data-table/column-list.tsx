"use client";

import { CaretDownIcon, CaretUpIcon, DotsSixVerticalIcon, LockSimpleIcon, LockSimpleOpenIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import {
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";

import { focusRing } from "../../lib/styles";
import { Button } from "../button";
import { Switch } from "../switch";
import { Tag } from "../tag";

export interface ColumnOption {
  id: string;
  label: string;
  visible: boolean;
  /** A locked column cannot be hidden or moved. */
  locked?: boolean;
}

export interface ColumnListProps {
  /** The columns, in the order they show. */
  columns: readonly ColumnOption[];
  /** Called with all columns after each change. */
  onColumnsChange: (columns: ColumnOption[]) => void;
  /** Lets people lock columns too. */
  lockable?: boolean;
  /** The text of the button that shows every column. */
  selectAllLabel?: ReactNode;
  /** Writes how many columns show. */
  getCountLabel?: (count: number) => ReactNode;
  /** Names the handle that moves a column. */
  getMoveLabel?: (label: string) => string;
  /** Names the button that moves a column up by one. */
  getMoveUpLabel?: (label: string) => string;
  /** Names the button that moves a column down by one. */
  getMoveDownLabel?: (label: string) => string;
  /** Names the button that locks a column. */
  getLockLabel?: (label: string) => string;
  /** What screen readers hear after a column has moved. */
  getMovedLabel?: (label: string, position: number, count: number) => string;
  className?: string;
}

/** Shows, hides and reorders columns. Drag a handle, press its up and down arrow keys, or use the two buttons. */
export function ColumnList({
  columns,
  onColumnsChange,
  lockable = false,
  selectAllLabel = "Select all",
  getCountLabel = (count) => `${count} selected`,
  getMoveLabel = (label) => `Move ${label}`,
  getMoveUpLabel = (label) => `Move ${label} up`,
  getMoveDownLabel = (label) => `Move ${label} down`,
  getLockLabel = (label) => `Lock ${label}`,
  getMovedLabel = (label, position, count) => `${label}, ${position} of ${count}`,
  className,
}: ColumnListProps): ReactElement {
  const list = useRef<HTMLUListElement>(null);
  const [dragged, setDragged] = useState<string>();
  const [message, setMessage] = useState("");

  const update = (id: string, change: Partial<ColumnOption>) =>
    onColumnsChange(columns.map((column) => (column.id === id ? { ...column, ...change } : column)));

  /** Moves a column to where another one is. Locked columns keep their place. */
  const move = (id: string, target: number) => {
    const free = columns.filter((column) => !column.locked);
    const from = free.findIndex((column) => column.id === id);
    const to = free.findIndex((column) => column.id === columns[target]?.id);
    if (from === -1 || to === -1 || from === to) return;
    const [moved] = free.splice(from, 1);
    free.splice(to, 0, moved!);
    const next = columns.map((column) => (column.locked ? column : free.shift()!));
    onColumnsChange(next);
    setMessage(getMovedLabel(moved!.label, next.indexOf(moved!) + 1, next.length));
  };

  const onDrag = useEffectEvent((y: number) => {
    const rows = [...(list.current?.children ?? [])];
    const target = rows.findIndex((row) => {
      const { top, bottom } = row.getBoundingClientRect();
      return y >= top && y < bottom;
    });
    if (dragged !== undefined && target !== -1) move(dragged, target);
  });

  useEffect(() => {
    if (dragged === undefined) return;
    // On the window, because the handle itself moves in the page while people drag it.
    const controller = new AbortController();
    const { signal } = controller;
    window.addEventListener("pointermove", (event) => onDrag(event.clientY), { signal });
    for (const type of ["pointerup", "pointercancel"]) {
      window.addEventListener(type, () => setDragged(undefined), { signal });
    }
    return () => controller.abort();
  }, [dragged]);

  /** The place one step up or down, past locked columns. There is no column there at either end. */
  const findStep = (id: string, step: number) => {
    let target = columns.findIndex((column) => column.id === id) + step;
    while (columns[target]?.locked) target += step;
    return target;
  };

  const onKeyDown = (event: KeyboardEvent, id: string) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    move(id, findStep(id, step));
  };

  const stepButton = (id: string, step: number, name: string, icon: ReactNode) => {
    const target = findStep(id, step);
    const atEnd = columns[target] === undefined;
    return (
      <button
        data-slot="column-list-move"
        type="button"
        aria-label={name}
        // Stays focusable, so that reaching an end does not drop the keyboard focus.
        aria-disabled={atEnd || undefined}
        onClick={atEnd ? undefined : () => move(id, target)}
        className={cn(
          "flex h-8 w-6 shrink-0 cursor-pointer items-center justify-center rounded-sm text-placeholder hover:bg-accent hover:text-foreground pointer-coarse:h-10 pointer-coarse:w-8",
          "aria-disabled:cursor-not-allowed aria-disabled:bg-transparent aria-disabled:text-disabled-foreground",
          focusRing,
          "outline-offset-0",
        )}
      >
        {icon}
      </button>
    );
  };

  return (
    <div data-slot="column-list" className={cn("w-full font-brifl text-sm leading-tight", className)}>
      <ul ref={list} data-slot="column-list-items">
        {columns.map(({ id, label, visible, locked = false }) => (
          <li
            key={id}
            className={cn("flex h-10 items-center gap-2 rounded-sm", dragged === id && "bg-accent-strong")}
          >
            <button
              data-slot="column-list-handle"
              type="button"
              aria-label={getMoveLabel(label)}
              disabled={locked}
              onPointerDown={(event: PointerEvent) => event.button === 0 && setDragged(id)}
              onKeyDown={(event) => onKeyDown(event, id)}
              className={cn(
                "flex h-6 shrink-0 cursor-grab pointer-coarse:-mx-2 pointer-coarse:h-10 pointer-coarse:px-2 touch-none items-center rounded-sm text-placeholder hover:text-foreground active:cursor-grabbing",
                "disabled:cursor-not-allowed disabled:text-disabled-foreground",
                focusRing,
                "outline-offset-0",
              )}
            >
              <DotsSixVerticalIcon aria-hidden size={20} />
            </button>
            {/* The switch is a control inside the label, which names it. */}
            <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 has-data-disabled:cursor-not-allowed">
              <Switch
                checked={visible}
                disabled={locked}
                onCheckedChange={(checked) => update(id, { visible: checked })}
              />
              <span className="truncate">{label}</span>
            </label>
            {!locked && (
              <span className="flex shrink-0">
                {stepButton(id, -1, getMoveUpLabel(label), <CaretUpIcon aria-hidden size={14} weight="bold" />)}
                {stepButton(id, 1, getMoveDownLabel(label), <CaretDownIcon aria-hidden size={14} weight="bold" />)}
              </span>
            )}
            {lockable && (
              <button
                data-slot="column-list-toggle"
                type="button"
                aria-label={getLockLabel(label)}
                aria-pressed={locked}
                onClick={() => update(id, { locked: !locked })}
                className={cn(
                  "flex size-8 shrink-0 pointer-coarse:size-10 cursor-pointer items-center justify-center rounded-sm text-placeholder hover:bg-accent aria-pressed:text-accent-foreground",
                  focusRing,
                  "outline-offset-0",
                )}
              >
                {locked ? <LockSimpleIcon aria-hidden size={20} /> : <LockSimpleOpenIcon aria-hidden size={20} />}
              </button>
            )}
          </li>
        ))}
      </ul>
      <div data-slot="column-list-footer" className="mt-2 flex items-center justify-between gap-4">
        <Button
          type="button"
          variant="text"
          size="sm"
          onClick={() => onColumnsChange(columns.map((column) => (column.locked ? column : { ...column, visible: true })))}
        >
          {selectAllLabel}
        </Button>
        <Tag>{getCountLabel(columns.filter((column) => column.visible).length)}</Tag>
      </div>
      <span role="status" className="sr-only">
        {message}
      </span>
    </div>
  );
}
