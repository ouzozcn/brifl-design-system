import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useNavigate } from "react-router";

import { components, gallery, getId, sections } from "../lib/pages";

interface Result {
  title: string;
  group: string;
  to: string;
  /** Other words that find it. */
  words: string;
}

const pages: Result[] = [
  { title: "All components", group: "Components", to: `/${gallery.slug}`, words: "gallery" },
  ...sections.flatMap(({ title: group, pages: list }) =>
    list.map(({ slug, title, description }) => ({ title, group, to: `/${slug}`, words: description })),
  ),
];

const parts: Result[] = components.flatMap(({ slug, title: group, examples, parts: exported }) => [
  ...exported
    .map((part) => (typeof part === "string" ? part : part.name))
    .filter((name) => name !== group)
    .map((title) => ({ title, group, to: `/${slug}#${getId(title)}`, words: "" })),
  ...examples.map(({ title }) => ({ title, group, to: `/${slug}#${getId(title)}`, words: group })),
]);

function search(query: string) {
  const text = query.trim().toLowerCase();
  if (!text) return pages;
  const rank = ({ title, words }: Result) => {
    const name = title.toLowerCase();
    if (name.startsWith(text)) return 0;
    if (name.includes(text)) return 1;
    const all = `${name} ${words.toLowerCase()}`;
    return text.split(/\s+/).every((word) => all.includes(word)) ? 2 : 3;
  };
  return [...pages, ...parts]
    .map((result) => ({ result, rank: rank(result) }))
    .filter((entry) => entry.rank < 3)
    .toSorted((a, b) => a.rank - b.rank)
    .slice(0, 20)
    .map(({ result }) => result);
}

const subscribe = () => () => {};
const isApple = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

export function Search() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const apple = useSyncExternalStore(subscribe, isApple, () => true);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const typing = (event.target as HTMLElement).closest("input, textarea, [contenteditable]");
      const shortcut = event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey);
      if (!shortcut && !(event.key === "/" && !typing)) return;
      event.preventDefault();
      setOpen(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function go({ to }: Result) {
    setOpen(false);
    void navigate(to);
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => setOpen(next)}
      onOpenChangeComplete={(next) => {
        if (!next) setQuery("");
      }}
    >
      <Dialog.Trigger
        aria-keyshortcuts="Meta+K Control+K"
        className="focusable flex h-9 cursor-pointer items-center gap-2 rounded-lg text-sm text-quiet transition-colors hover:text-ink max-lg:w-9 max-lg:justify-center max-lg:hover:bg-panel lg:mr-1 lg:w-60 lg:border lg:border-line lg:px-3 lg:hover:border-quiet/50"
      >
        <MagnifyingGlassIcon size={16} className="max-lg:size-4.5" />
        <span className="max-lg:sr-only">Search</span>
        <kbd aria-hidden className="ml-auto font-sans text-xs max-lg:hidden">{apple ? "⌘K" : "Ctrl K"}</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-30 bg-black/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup
          // After a result is chosen, focus belongs to the new page.
          finalFocus={(reason) => reason === "keyboard" || reason === "mouse"}
          className="fixed top-[max(1rem,12vh)] left-1/2 z-30 flex max-h-[min(30rem,76vh)] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 flex-col overflow-hidden rounded-xl border border-line bg-page text-ink shadow-2xl transition-[opacity,scale] duration-150 outline-none data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0 motion-reduce:transition-none"
        >
          <Dialog.Title className="sr-only">Search the documentation</Dialog.Title>
          <Autocomplete.Root
            inline
            open
            mode="none"
            autoHighlight="always"
            keepHighlight
            items={search(query)}
            value={query}
            onValueChange={(next) => setQuery(next)}
            itemToStringValue={({ title }: Result) => title}
          >
            <div className="flex shrink-0 items-center gap-3 border-b border-line px-4 text-quiet">
              <MagnifyingGlassIcon size={18} />
              <Autocomplete.Input
                aria-label="Search the documentation"
                placeholder="Search components, examples and guides"
                className="h-13 min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-quiet"
              />
              <Dialog.Close className="focusable cursor-pointer rounded-sm text-xs">Close</Dialog.Close>
            </div>
            <Autocomplete.Empty className="px-4 py-8 text-center text-sm text-quiet empty:hidden">
              Nothing found. Try the name of a component.
            </Autocomplete.Empty>
            <Autocomplete.List className="overflow-y-auto overscroll-contain p-2 outline-none data-empty:hidden">
              {(result: Result) => (
                <Autocomplete.Item
                  key={result.to}
                  value={result}
                  onClick={() => go(result)}
                  className="flex cursor-pointer items-center justify-between gap-4 rounded-md px-3 py-2.5 text-sm outline-none select-none data-highlighted:bg-panel data-highlighted:text-brand"
                >
                  {result.title}
                  <span className="text-xs text-quiet">{result.group}</span>
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Root>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
