import { Dialog } from "@base-ui/react/dialog";
import { Tabs } from "@base-ui/react/tabs";
import { Tooltip } from "@brifl/react";
import {
  ArrowClockwiseIcon,
  ArrowUpRightIcon,
  CornersOutIcon,
  DesktopIcon,
  DeviceMobileIcon,
  DeviceTabletIcon,
  type Icon,
  XIcon,
} from "@phosphor-icons/react";
import { type ComponentProps, type ComponentType, Fragment, useEffect, useRef, useState } from "react";

import type { Code } from "../lib/code";
import type { Accessibility } from "../lib/pages";
import { useDark } from "../lib/theme";
import { AccessibilityPanel } from "./accessibility-panel";
import { CopyButton, HighlightedCode } from "./code-block";

const sizes = {
  desktop: { label: "Desktop", icon: DesktopIcon },
  tablet: { label: "Tablet", icon: DeviceTabletIcon, width: 768, height: 640 },
  phone: { label: "Phone", icon: DeviceMobileIcon, width: 375, height: 640 },
} satisfies Record<string, { label: string; icon: Icon; width?: number; height?: number }>;

type Size = keyof typeof sizes;

/** The preview that is one HTML file has no separate pages to show in a frame or a new tab. */
const hasPreviewPages = import.meta.env.MODE !== "preview";

/** A live example with its code and accessibility, and tools to try it on other screen sizes. */
export function ExampleFrame({
  preview: Preview,
  code,
  path,
  title,
  accessibility,
  tall = false,
}: {
  preview: ComponentType;
  code: Code;
  /** The page that shows only this example. */
  path: string;
  /** Names the example for screen readers. */
  title: string;
  accessibility: Accessibility;
  tall?: boolean;
}) {
  const [tab, setTab] = useState<"preview" | "code" | "accessibility">("preview");
  const [size, setSize] = useState<Size>("desktop");
  const [reloads, setReloads] = useState(0);
  // Measures the colors again when the theme changes.
  const [dark] = useDark();
  const device = sizes[size];

  return (
    <Tabs.Root
      value={tab}
      onValueChange={(next) => setTab(next)}
      role="group"
      aria-label={`${title} example`}
      className="overflow-hidden rounded-xl border border-line bg-panel"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 p-1.5">
        <Tabs.List aria-label="View" className={group}>
          <Tabs.Tab value="preview" className={`${segment} px-3 text-sm font-medium`}>
            Preview
          </Tabs.Tab>
          <Tabs.Tab value="code" className={`${segment} px-3 text-sm font-medium`}>
            Code
          </Tabs.Tab>
          {hasPreviewPages && (
            <Tabs.Tab value="accessibility" className={`${segment} px-3 text-sm font-medium`}>
              Accessibility
            </Tabs.Tab>
          )}
        </Tabs.List>
        <div className="flex items-center gap-2">
          {tab === "preview" && (
            <>
              <div className={group}>
                <ToolButton label="Reload preview" onClick={() => setReloads(reloads + 1)}>
                  <ArrowClockwiseIcon size={16} />
                </ToolButton>
                {hasPreviewPages && (
                  <>
                    <FullScreen title={title} path={path} size={size} onSizeChange={setSize} />
                    <Tooltip content="Open in a new tab">
                      <a href={path} target="_blank" aria-label="Open in a new tab" className={`${segment} w-8 pointer-coarse:w-10`}>
                        <ArrowUpRightIcon size={16} />
                      </a>
                    </Tooltip>
                  </>
                )}
              </div>
              {hasPreviewPages && <SizeButtons size={size} onSizeChange={setSize} className="max-md:hidden" />}
            </>
          )}
          <div className={group}>
            <CopyButton text={code.source} className="size-8! pointer-coarse:size-10!" />
          </div>
        </div>
      </div>

      <Tabs.Panel value="preview" keepMounted tabIndex={-1} className={panel}>
        {"width" in device ? (
          <DeviceFrame key={reloads} title={`${title} on a ${size}`} src={path} width={device.width} height={device.height} />
        ) : (
          <div className={`canvas flex overflow-x-auto p-6 md:p-10 ${tall ? "min-h-96" : "min-h-64"}`}>
            <div className="m-auto flex max-w-full min-w-0 flex-1 justify-center">
              <Fragment key={reloads}>
                <Preview />
              </Fragment>
            </div>
          </div>
        )}
      </Tabs.Panel>
      <Tabs.Panel
        value="code"
        keepMounted
        tabIndex={-1}
        className={`${panel} bg-page [&_.shiki]:max-h-120 ${tall ? "min-h-96" : "min-h-64"}`}
      >
        <HighlightedCode html={code.html} />
      </Tabs.Panel>
      {hasPreviewPages && (
        <Tabs.Panel
          value="accessibility"
          tabIndex={-1}
          className={`${panel} bg-page ${tall ? "min-h-96" : "min-h-64"}`}
        >
          <AccessibilityPanel key={String(dark)} path={path} title={title} {...accessibility} />
        </Tabs.Panel>
      )}
    </Tabs.Root>
  );
}

const group = "flex rounded-lg border border-line bg-page p-0.5";

/** One control in a group. The selected one has an outline, so it does not depend on color alone. */
const segment = [
  "focusable flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent text-quiet -outline-offset-2 transition-colors hover:text-ink pointer-coarse:h-10",
  "data-active:border-quiet data-active:bg-panel data-active:text-ink aria-pressed:border-quiet aria-pressed:bg-panel aria-pressed:text-ink",
  "forced-colors:border-[Canvas] forced-colors:data-active:border-[Highlight] forced-colors:aria-pressed:border-[Highlight]",
].join(" ");

const panel = "overflow-hidden rounded-t-xl border-t border-line outline-none";

function ToolButton({ label, className = "", ...props }: ComponentProps<"button"> & { label: string }) {
  return (
    <Tooltip content={label}>
      <button type="button" aria-label={label} {...props} className={`${segment} w-8 pointer-coarse:w-10 ${className}`} />
    </Tooltip>
  );
}

function SizeButtons({
  size,
  onSizeChange,
  className = "",
}: {
  size: Size;
  onSizeChange: (size: Size) => void;
  className?: string;
}) {
  return (
    <div role="group" aria-label="Screen size" className={`${group} ${className}`}>
      {(Object.keys(sizes) as Size[]).map((name) => {
        const { label, icon: SizeIcon } = sizes[name];
        return (
          <ToolButton key={name} label={label} aria-pressed={size === name} onClick={() => onSizeChange(name)}>
            <SizeIcon size={16} />
          </ToolButton>
        );
      })}
    </div>
  );
}

/** Shows a page as a screen of this size does. It gets smaller when there is no room for it. */
function DeviceFrame({ title, src, width, height }: { title: string; src: string; width: number; height: number }) {
  const container = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry!.contentRect.width / width)));
    observer.observe(container.current!);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={container} className="flex justify-center overflow-hidden" style={{ height: height * scale }}>
      {/* oxlint-disable-next-line react/iframe-missing-sandbox -- It is a page of this website. */}
      <iframe
        title={title}
        src={src}
        className="shrink-0 origin-top border-x border-line bg-background"
        style={{ width, height, scale }}
      />
    </div>
  );
}

function FullScreen({
  title,
  path,
  size,
  onSizeChange,
}: {
  title: string;
  path: string;
  size: Size;
  onSizeChange: (size: Size) => void;
}) {
  const [open, setOpen] = useState(false);
  const [reloads, setReloads] = useState(0);
  const device = sizes[size];

  return (
    <Dialog.Root open={open} onOpenChange={(next) => setOpen(next)}>
      <Dialog.Trigger render={<ToolButton label="Full screen" className="max-md:hidden" />}>
        <CornersOutIcon size={16} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup className="fixed inset-0 z-30 flex flex-col bg-panel text-ink outline-none">
          <div className="flex items-center gap-2 p-1.5 pl-4">
            <Dialog.Title className="mr-auto truncate text-sm font-medium">{title}</Dialog.Title>
            <div className={group}>
              <ToolButton label="Reload preview" onClick={() => setReloads(reloads + 1)}>
                <ArrowClockwiseIcon size={16} />
              </ToolButton>
            </div>
            <SizeButtons size={size} onSizeChange={onSizeChange} />
            <div className={group}>
              <Dialog.Close render={<ToolButton label="Close full screen" />}>
                <XIcon size={16} />
              </Dialog.Close>
            </div>
          </div>
          {/* oxlint-disable-next-line react/iframe-missing-sandbox -- It is a page of this website. */}
          <iframe
            key={reloads}
            title={`${title} on a full screen`}
            src={path}
            onLoad={({ currentTarget }) => {
              const frame = currentTarget.contentWindow!;
              const onKeyDown = (event: KeyboardEvent) => {
                // An open menu or dialog in the example closes first.
                if (event.key === "Escape" && !frame.document.querySelector("[data-open]")) setOpen(false);
              };
              frame.addEventListener("keydown", onKeyDown, { capture: true });
            }}
            className="mx-auto min-h-0 w-full flex-1 border border-line bg-background"
            style={{ maxWidth: "width" in device ? device.width : undefined }}
          />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
