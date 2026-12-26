import { type ComponentType, useId, useState } from "react";

import type { Code } from "../lib/examples";
import { CopyButton, HighlightedCode } from "./code-block";

/** Code up to this many lines shows in full. */
const shortCode = 8;

export function ExampleFrame({
  preview: Preview,
  code: { source, html },
  tall = false,
}: {
  preview: ComponentType;
  code: Code;
  tall?: boolean;
}) {
  const codeId = useId();
  const long = source.split("\n").length > shortCode;
  const [open, setOpen] = useState(false);
  const cut = long && !open;

  return (
    <div className="overflow-hidden rounded-xl border border-line">
      <div className={`canvas flex overflow-x-auto p-6 md:p-10 ${tall ? "min-h-72" : "min-h-40"}`}>
        <div className="m-auto flex max-w-full min-w-0 flex-1 justify-center">
          <Preview />
        </div>
      </div>
      <div className="relative border-t border-line bg-panel">
        <CopyButton text={source} className="absolute top-1.5 right-1.5 z-1 bg-panel" />
        <div id={codeId} inert={cut} className={cut ? "h-28 overflow-hidden" : "[&_.shiki]:max-h-120"}>
          <HighlightedCode html={html} />
        </div>
        {long && (
          <div
            className={
              cut
                ? "pointer-events-none absolute inset-0 flex items-end justify-center bg-linear-to-b from-transparent to-panel to-85% pb-4"
                : "flex justify-center border-t border-line py-2"
            }
          >
            <button
              type="button"
              aria-expanded={open}
              aria-controls={codeId}
              onClick={() => setOpen(!open)}
              className="focusable pointer-events-auto h-8 cursor-pointer rounded-md border border-line bg-page px-3 text-sm font-medium transition-colors hover:border-quiet"
            >
              {open ? "Hide code" : "View code"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
