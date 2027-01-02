import { PreviewCard } from "@base-ui/react/preview-card";
import { createElement } from "react";
import { Link } from "react-router";

import { RichText } from "../layout/rich-text";
import { getPreview } from "../lib/examples";
import { type ComponentPage, generalComponents } from "../lib/pages";

/**
 * Components that are only a button or a field until they are open, so a picture shows them open.
 * `pnpm --filter website build:images` makes the pictures, and has the same list.
 */
const shownOpen = new Set([
  "alert-dialog",
  "autocomplete",
  "combobox",
  "context-menu",
  "date-picker",
  "dialog",
  "drawer",
  "dropdown-menu",
  "menubar",
  "navigation-menu",
  "popover",
  "preview-card",
  "select",
  "time-picker",
  "toast",
  "tooltip",
]);
/** Their pictures end at the edge of the dialog, so they need one here. */
const dialogs = new Set(["alert-dialog", "dialog", "drawer", "toast"]);
/** The one-file preview of the website has no pictures. */
const hasPictures = import.meta.env.MODE !== "preview";

const preview = PreviewCard.createHandle<ComponentPage>();

/** The names of all components. Hovering or focusing one shows what it looks like. */
export function ComponentList() {
  return (
    <>
      <ul
        data-scroll="names"
        className="mt-8 flex flex-wrap gap-x-5 gap-y-1.5 font-brifl text-xl leading-snug sm:text-2xl md:gap-x-7 md:gap-y-3 md:text-3xl"
      >
        {generalComponents.map((page) => (
          <li key={page.slug}>
            <PreviewCard.Trigger
              handle={preview}
              payload={page}
              delay={120}
              closeDelay={120}
              render={<Link to={`/${page.slug}`} />}
              className="focusable rounded-sm text-quiet transition-colors hover:text-brand data-popup-open:text-brand"
            >
              {page.title}
            </PreviewCard.Trigger>
          </li>
        ))}
      </ul>
      <PreviewCard.Root handle={preview}>
        {({ payload }) => (
          <PreviewCard.Portal>
            <PreviewCard.Positioner
              side="top"
              sideOffset={10}
              collisionPadding={{ top: 72, left: 12, right: 12, bottom: 12 }}
              className="z-10 transition-[top,left,right,bottom,transform] duration-300 ease-out data-instant:transition-none motion-reduce:transition-none"
            >
              <PreviewCard.Popup className="w-84 origin-(--transform-origin) overflow-hidden rounded-2xl border border-line bg-page text-ink shadow-dialog transition-[scale,opacity] duration-300 ease-spring data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-85 data-starting-style:opacity-0 motion-reduce:transition-none">
                {payload && <Preview key={payload.slug} page={payload} />}
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        )}
      </PreviewCard.Root>
    </>
  );
}

function Preview({ page }: { page: ComponentPage }) {
  return (
    <>
      <div inert className="canvas flex h-48 items-center justify-center overflow-hidden border-b border-line">
        <div className="animate-pop-in flex size-full items-center justify-center">
          <Picture page={page} />
        </div>
      </div>
      <p className="min-h-16 px-4 py-3 text-sm leading-normal text-pretty text-quiet">
        <RichText text={page.description} />
      </p>
    </>
  );
}

function Picture({ page }: { page: ComponentPage }) {
  if (hasPictures && shownOpen.has(page.slug)) {
    return ["light", "dark"].map((theme) => (
      <img
        key={theme}
        src={`/open/${page.slug}-${theme}.png`}
        alt=""
        loading="lazy"
        className={`${dialogs.has(page.slug) ? "max-h-40 max-w-76 rounded-lg shadow-soft ring-1 ring-border" : "max-h-full max-w-full"} ${theme === "dark" ? "not-dark:hidden" : "dark:hidden"}`}
      />
    ));
  }
  return (
    <div className="flex w-[125%] shrink-0 scale-75 justify-center">{createElement(getPreview(page, "demo"))}</div>
  );
}
