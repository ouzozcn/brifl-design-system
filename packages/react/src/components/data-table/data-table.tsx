"use client";

import { CaretDownIcon, CaretUpIcon, ColumnsIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import {
  type ColumnDef,
  type ColumnHelper,
  columnFilteringFeature,
  columnOrderingFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  type FilterFn,
  filterFn_equalsString,
  filterFn_includesString,
  filterFn_inNumberRange,
  globalFilteringFeature,
  type ReactTable,
  type Row,
  type RowData,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_datetime,
  sortFn_text,
  type TableOptions,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { cn } from "cn";
import { type ReactElement, type ReactNode, useEffect } from "react";

import { announce } from "../../lib/announce";
import { focusRing } from "../../lib/styles";
import { IconButton } from "../button";
import { Checkbox } from "../checkbox";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../input";
import { Pagination, PaginationPageSize, type PaginationProps } from "../pagination";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { Table, TableBody, TableCell, TableHead, TableHeader, type TableProps, TableRow } from "../table";
import { ColumnList } from "./column-list";

export interface DataTableColumnMeta {
  /** The name in the column list, when `header` is not plain text. */
  label?: string;
  align?: "start" | "center" | "end";
}

const filterFn_oneOf: FilterFn<any, any> = (row, id, chosen: unknown[]) => chosen.includes(row.getValue(id));
filterFn_oneOf.autoRemove = (chosen: unknown[] | undefined) => !chosen?.length;

const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  columnOrderingFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: {
    includesString: filterFn_includesString,
    equalsString: filterFn_equalsString,
    inNumberRange: filterFn_inNumberRange,
    oneOf: filterFn_oneOf,
  },
  sortFns: { alphanumeric: sortFn_alphanumeric, datetime: sortFn_datetime, text: sortFn_text },
  columnMeta: {} as DataTableColumnMeta,
});

export type DataTableFeatures = typeof features;
/** The table that `useDataTable` returns, with every method of TanStack Table. */
export type DataTableInstance<Data extends RowData> = ReactTable<DataTableFeatures, Data>;
export type DataTableRow<Data extends RowData> = Row<DataTableFeatures, Data>;
export type DataTableColumn<Data extends RowData> = ColumnDef<DataTableFeatures, Data, any>;
export type DataTableOptions<Data extends RowData> = Omit<TableOptions<DataTableFeatures, Data>, "features">;

/** Returns TanStack Table's column helper. Call it outside the component, so that the columns stay the same. */
export function createDataTableColumns<Data extends RowData>(): ColumnHelper<DataTableFeatures, Data> {
  return createColumnHelper<DataTableFeatures, Data>();
}

/**
 * Sets up TanStack Table with sorting, search, filters, row selection, paging and column settings. It takes the
 * same options, so sorting or paging can also happen on a server.
 */
export function useDataTable<Data extends RowData>(options: DataTableOptions<Data>): DataTableInstance<Data> {
  return useTable({ globalFilterFn: "includesString", ...options, features } as TableOptions<DataTableFeatures, Data>);
}

export interface DataTableProps<Data extends RowData> extends Omit<TableProps, "children"> {
  /** The table from `useDataTable`. */
  table: DataTableInstance<Data>;
  /** Adds a checkbox to each row. */
  selectable?: boolean;
  /** Names a row for screen readers, for example with a person's name. */
  getRowLabel?: (row: Data) => string;
  /** Shown at the end of each row, usually a DropdownMenu. */
  rowActions?: (row: Data) => ReactNode;
  /** Adds a button at the end of the header that shows, hides and reorders the columns. */
  columnSettings?: boolean;
  /** Shown when there are no rows. */
  emptyMessage?: ReactNode;
  /** Names the checkboxes, the column settings and the actions for screen readers, for other languages. */
  labels?: Partial<DataTableLabels>;
}

export interface DataTableLabels {
  selectAll: string;
  selectRow: (name: string) => string;
  columnSettings: string;
  actions: string;
}

const defaultLabels: DataTableLabels = {
  selectAll: "Select all rows",
  selectRow: (name) => `Select ${name}`,
  columnSettings: "Columns",
  actions: "Actions",
};

const alignments = { start: "text-left", center: "text-center", end: "text-right" };

/** Draws the table from `useDataTable`. */
export function DataTable<Data extends RowData>({
  table,
  selectable = false,
  getRowLabel,
  rowActions,
  columnSettings = false,
  emptyMessage = "There is no data to show",
  labels: labelsProp,
  ...props
}: DataTableProps<Data>): ReactElement {
  const labels = { ...defaultLabels, ...labelsProp };
  const { rows } = table.getRowModel();
  const hasEnd = rowActions !== undefined || columnSettings;
  const width = table.getVisibleLeafColumns().length + Number(selectable) + Number(hasEnd);
  return (
    <Table data-slot="data-table" {...props}>
      <TableHeader>
        {table.getHeaderGroups().map((group, index) => (
          <tr key={group.id}>
            {selectable && (
              <TableHead className="w-px pr-0">
                {index === 0 && (
                  <Checkbox
                    aria-label={labels.selectAll}
                    checked={rows.length > 0 && table.getIsAllPageRowsSelected()}
                    indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
                    onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
                  />
                )}
              </TableHead>
            )}
            {group.headers.map((header) => {
              const { column } = header;
              const sorted = column.getIsSorted();
              const align = column.columnDef.meta?.align ?? "start";
              const content = header.isPlaceholder ? null : <table.FlexRender header={header} />;
              return (
                <TableHead
                  key={header.id}
                  colSpan={header.colSpan}
                  aria-sort={sorted ? (sorted === "asc" ? "ascending" : "descending") : undefined}
                  className={alignments[align]}
                >
                  {column.getCanSort() && content ? (
                    <button
                      data-slot="data-table-sort"
                      type="button"
                      onClick={column.getToggleSortingHandler()}
                      className={cn(
                        "relative inline-flex cursor-pointer items-center gap-2 rounded-sm after:absolute after:-inset-x-1 after:-inset-y-3 hover:text-foreground",
                        focusRing,
                      )}
                    >
                      {content}
                      <SortIcon sorted={sorted} />
                    </button>
                  ) : (
                    content
                  )}
                </TableHead>
              );
            })}
            {hasEnd && (
              <TableHead className="w-px text-center">
                {index === 0 && columnSettings ? (
                  <DataTableColumnSettings table={table} label={labels.columnSettings} />
                ) : (
                  <span className="sr-only">{labels.actions}</span>
                )}
              </TableHead>
            )}
          </tr>
        ))}
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id} selected={row.getIsSelected()}>
            {selectable && (
              <TableCell className="pr-0">
                <Checkbox
                  aria-label={labels.selectRow(getRowLabel?.(row.original) ?? row.id)}
                  checked={row.getIsSelected()}
                  disabled={!row.getCanSelect()}
                  onCheckedChange={(checked) => row.toggleSelected(checked)}
                />
              </TableCell>
            )}
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id} className={alignments[cell.column.columnDef.meta?.align ?? "start"]}>
                <table.FlexRender cell={cell} />
              </TableCell>
            ))}
            {hasEnd && <TableCell className="text-center">{rowActions?.(row.original)}</TableCell>}
          </TableRow>
        ))}
        {rows.length === 0 && (
          <tr>
            <TableCell colSpan={width} className="py-10 text-center text-muted-foreground">
              {emptyMessage}
            </TableCell>
          </tr>
        )}
      </TableBody>
    </Table>
  );
}

function SortIcon({ sorted }: { sorted: false | "asc" | "desc" }) {
  return (
    <span data-slot="data-table-sort-icon" aria-hidden className="flex flex-col text-placeholder *:-my-0.5">
      <CaretUpIcon size={12} weight="fill" className={cn(sorted === "asc" && "text-accent-foreground", sorted === "desc" && "opacity-40")} />
      <CaretDownIcon size={12} weight="fill" className={cn(sorted === "desc" && "text-accent-foreground", sorted === "asc" && "opacity-40")} />
    </span>
  );
}

function DataTableColumnSettings<Data extends RowData>({
  table,
  label,
}: {
  table: DataTableInstance<Data>;
  label: string;
}) {
  const columns = table.getAllLeafColumns().map((column) => {
    const { header, meta } = column.columnDef;
    return {
      id: column.id,
      label: meta?.label ?? (typeof header === "string" ? header : column.id),
      visible: column.getIsVisible(),
      locked: !column.getCanHide(),
    };
  });
  return (
    <Popover>
      <PopoverTrigger
        render={
          <IconButton size="sm" variant="text" aria-label={label} className="text-foreground">
            <ColumnsIcon className="size-5!" />
          </IconButton>
        }
      />
      <PopoverContent align="end" aria-label={label} className="w-70 px-[11px] py-[7px]">
        <ColumnList
          columns={columns}
          onColumnsChange={(next) => {
            table.setColumnOrder(next.map(({ id }) => id));
            table.setColumnVisibility(Object.fromEntries(next.map(({ id, visible }) => [id, visible])));
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

export interface DataTableSearchProps<Data extends RowData> {
  /** The table from `useDataTable`. */
  table: DataTableInstance<Data>;
  placeholder?: string;
  /** What screen readers hear after a search. */
  getResultLabel?: (count: number) => string;
  className?: string;
}

/** Searches the text of every column. */
export function DataTableSearch<Data extends RowData>({
  table,
  placeholder = "Search",
  getResultLabel = (count) => (count === 1 ? "1 result" : `${count} results`),
  className,
}: DataTableSearchProps<Data>): ReactElement {
  const text = (table.state.globalFilter as string | undefined) ?? "";
  const message = text ? getResultLabel(table.getFilteredRowModel().rows.length) : "";
  useEffect(() => {
    if (!message) return;
    // Waits until people stop typing.
    const timer = setTimeout(() => announce(message), 500);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <InputGroup className={cn("max-w-120", className)}>
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={text}
        onValueChange={(next) => table.setGlobalFilter(next)}
      />
    </InputGroup>
  );
}

export interface DataTablePaginationProps<Data extends RowData>
  extends Omit<PaginationProps, "count" | "page" | "defaultPage" | "onPageChange" | "getHref" | "children"> {
  /** The table from `useDataTable`. */
  table: DataTableInstance<Data>;
  /** The choices for rows per page. Without them, that choice does not show. */
  pageSizes?: readonly number[];
}

export function DataTablePagination<Data extends RowData>({
  table,
  pageSizes,
  className,
  ...props
}: DataTablePaginationProps<Data>): ReactElement {
  const { pageIndex, pageSize } = table.state.pagination;
  return (
    <Pagination
      {...props}
      count={Math.max(table.getPageCount(), 1)}
      page={pageIndex + 1}
      onPageChange={(page) => table.setPageIndex(page - 1)}
      className={cn("justify-end", className)}
    >
      {pageSizes && (
        <PaginationPageSize
          options={pageSizes}
          value={pageSize}
          onValueChange={(size) => table.setPageSize(size)}
        />
      )}
    </Pagination>
  );
}
