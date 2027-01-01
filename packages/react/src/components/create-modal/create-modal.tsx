"use client";

import { MagnifyingGlassIcon, PencilSimpleLineIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { type ReactElement, type ReactNode, type RefObject, useRef, useState } from "react";

import { announce } from "../../lib/announce";
import { focusRing } from "../../lib/styles";
import { Button, IconButton } from "../button";
import { Card, CardDescription, CardTitle } from "../card";
import { Empty } from "../empty";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../input";
import { ListItemMedia } from "../list";
import { Modal, ModalClose, ModalContent, ModalHeader, type ModalProps, ModalTitle, ModalTrigger } from "../modal";

export interface CreateModalTemplate {
  /** Tells the templates apart. */
  id: string;
  name: string;
  description?: string;
  /** An icon, which gets a colored square. */
  icon?: ReactNode;
  /** The colors of that square, such as `bg-brifl-secondary-10 text-brifl-ink`. */
  iconClassName?: string;
  /** A line under the description, such as the number of likes. */
  detail?: ReactNode;
  /** The categories that show it. */
  categories?: string[];
}

export interface CreateModalProps extends Pick<ModalProps, "open" | "defaultOpen" | "onOpenChange"> {
  /** The Button that opens the modal. Leave it out when you set `open` yourself. */
  trigger?: ReactElement;
  /** What people create, such as “Create a new form”. */
  title: string;
  /** Runs when people start without a template. Without it, that choice is not there. */
  onStartBlank?: () => void;
  /** The text of that choice. */
  startBlankLabel?: string;
  /** What people can start from. */
  templates: CreateModalTemplate[];
  /** Runs when people choose a template. The modal closes. */
  onSelect: (template: CreateModalTemplate) => void;
  /** Shows a second button on each template. The modal stays open. */
  onPreview?: (template: CreateModalTemplate) => void;
  /** The categories, in order. By default, those of the templates. */
  categories?: string[];
  /** Names the list of categories. */
  categoriesLabel?: string;
  /** The category that shows every template. */
  allLabel?: string;
  /** Names the search field, and is its placeholder. */
  searchLabel?: string;
  /** The button that chooses a template. */
  selectLabel?: string;
  /** The button that shows a template. */
  previewLabel?: string;
  /** What to say when nothing matches. */
  emptyText?: ReactNode;
  /** What screen readers hear after the list changes. */
  getResultsText?: (count: number) => string;
  /** Names the close button. */
  closeLabel?: string;
}

/** Starts something new, from scratch or from a template. People can search the templates and filter them. */
export function CreateModal({
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  ...props
}: CreateModalProps): ReactElement {
  const startRef = useRef<HTMLButtonElement>(null);
  return (
    <Modal open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <ModalTrigger render={trigger} />}
      <ModalContent
        data-slot="create-modal"
        className="max-w-200 sm:h-160"
        initialFocus={props.onStartBlank ? startRef : undefined}
      >
        <CreateModalPanel {...props} startRef={startRef} />
      </ModalContent>
    </Modal>
  );
}

// On a phone everything under the title scrolls together. From `sm` on, only the templates do. On a phone held sideways
// ModalContent scrolls, so nothing in it may shrink.
const landscape = "[@media(max-height:30rem)]:shrink-0 [@media(max-height:30rem)]:overflow-visible";

type PanelProps = Omit<CreateModalProps, "trigger" | "open" | "defaultOpen" | "onOpenChange"> & {
  startRef: RefObject<HTMLButtonElement | null>;
};

/** It is only there while the modal is open, so the search starts empty each time. */
function CreateModalPanel({
  title,
  onStartBlank,
  startBlankLabel = "Start from scratch",
  templates,
  onSelect,
  onPreview,
  categories = [...new Set(templates.flatMap((template) => template.categories ?? []))],
  categoriesLabel = "Categories",
  allLabel = "All",
  searchLabel = "Search templates",
  selectLabel = "Use template",
  previewLabel = "Preview",
  emptyText = "No templates found.",
  getResultsText = (count) => (count === 1 ? "1 template" : `${count} templates`),
  closeLabel = "Close",
  startRef,
}: PanelProps) {
  const [category, setCategory] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const results = filterTemplates(templates, category, search);

  function update(nextCategory: string | null, nextSearch: string) {
    setCategory(nextCategory);
    setSearch(nextSearch);
    announce(getResultsText(filterTemplates(templates, nextCategory, nextSearch).length));
  }

  return (
    <>
      <ModalHeader className="justify-between">
        <ModalTitle>{title}</ModalTitle>
        <ModalClose
          render={
            <IconButton variant="text" size="sm" aria-label={closeLabel} className="-mr-1">
              <XIcon />
            </IconButton>
          }
        />
      </ModalHeader>
      <div
        data-slot="create-modal-body"
        className={cn(
          "flex min-h-0 flex-auto flex-col gap-5 overflow-y-auto px-5 pt-4 pb-5 sm:overflow-visible sm:px-6 sm:pb-0",
          landscape,
        )}
      >
        {onStartBlank && (
          <ModalClose
            render={
              <button
                ref={startRef}
                type="button"
                data-slot="create-modal-start"
                onClick={onStartBlank}
                className={cn(
                  "flex min-h-16 w-full shrink-0 cursor-pointer items-center gap-3 rounded-xl border border-primary bg-popover px-5 py-3 text-left font-brifl text-base leading-tight font-medium text-accent-foreground",
                  "transition-colors hover:bg-accent active:bg-accent-active motion-reduce:transition-none",
                  focusRing,
                )}
              >
                <PencilSimpleLineIcon aria-hidden className="size-6 shrink-0" />
                {startBlankLabel}
              </button>
            }
          />
        )}
        <div className={cn("flex flex-col gap-4 sm:min-h-0 sm:flex-auto sm:flex-row sm:gap-6", landscape)}>
          {categories.length > 0 && (
            <div
              role="group"
              aria-label={categoriesLabel}
              data-slot="create-modal-categories"
              className={cn(
                "-mx-5 flex shrink-0 gap-1 overflow-x-auto px-5 py-1 sm:m-0 sm:w-40 sm:flex-col sm:overflow-x-hidden sm:overflow-y-auto sm:px-0 sm:pt-0 sm:pb-6",
                landscape,
              )}
            >
              {[null, ...categories].map((name) => (
                <button
                  key={name ?? ""}
                  type="button"
                  data-slot="create-modal-category"
                  aria-pressed={name === category}
                  onClick={() => update(name, search)}
                  className={cn(
                    "flex min-h-9 shrink-0 cursor-pointer items-center rounded-lg px-3 py-1.5 text-left font-brifl text-sm leading-tight text-muted-foreground pointer-coarse:min-h-11",
                    "transition-colors hover:bg-muted hover:text-foreground motion-reduce:transition-none",
                    "aria-pressed:bg-accent-strong aria-pressed:font-medium aria-pressed:text-accent-foreground",
                    "forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:forced-color-adjust-none",
                    focusRing,
                    "-outline-offset-2",
                  )}
                >
                  {name ?? allLabel}
                </button>
              ))}
            </div>
          )}
          <div className={cn("flex min-w-0 flex-col gap-4 sm:min-h-0 sm:flex-1", landscape)}>
            <InputGroup className="shrink-0">
              <InputGroupAddon>
                <MagnifyingGlassIcon />
              </InputGroupAddon>
              <InputGroupInput
                type="search"
                aria-label={searchLabel}
                placeholder={searchLabel}
                value={search}
                onChange={(event) => update(category, event.target.value)}
              />
            </InputGroup>
            {results.length > 0 ? (
              <ul
                data-slot="create-modal-templates"
                className={cn(
                  // The margin and padding leave room for shadows and focus rings at the edge.
                  "-mx-1 grid list-none auto-rows-max gap-4 px-1 sm:min-h-0 sm:flex-auto sm:grid-cols-2 sm:overflow-y-auto sm:pb-6",
                  landscape,
                )}
              >
                {results.map((template) => (
                  <li key={template.id} className="flex">
                    <Card className="w-full gap-3 p-4">
                      <div className="flex items-center gap-3">
                        {template.icon && (
                          <ListItemMedia aria-hidden className={cn("size-10", template.iconClassName)}>
                            {template.icon}
                          </ListItemMedia>
                        )}
                        <CardTitle className="min-w-0 wrap-break-word">{template.name}</CardTitle>
                      </div>
                      {template.description && <CardDescription>{template.description}</CardDescription>}
                      {template.detail && (
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground [&_svg]:size-4">
                          {template.detail}
                        </div>
                      )}
                      <div data-slot="create-modal-actions" className="mt-auto flex flex-wrap gap-2 pt-1">
                        <ModalClose
                          render={
                            <Button
                              size="sm"
                              aria-label={`${selectLabel}: ${template.name}`}
                              onClick={() => onSelect(template)}
                            >
                              {selectLabel}
                            </Button>
                          }
                        />
                        {onPreview && (
                          <Button
                            size="sm"
                            variant="secondary"
                            aria-label={`${previewLabel}: ${template.name}`}
                            onClick={() => onPreview(template)}
                          >
                            {previewLabel}
                          </Button>
                        )}
                      </div>
                    </Card>
                  </li>
                ))}
              </ul>
            ) : (
              <Empty icon={<MagnifyingGlassIcon />} className="py-8">
                {emptyText}
              </Empty>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function filterTemplates(templates: CreateModalTemplate[], category: string | null, search: string) {
  const words = search.toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return templates.filter((template) => {
    if (category !== null && !template.categories?.includes(category)) return false;
    const text = `${template.name} ${template.description ?? ""}`.toLocaleLowerCase();
    return words.every((word) => text.includes(word));
  });
}
