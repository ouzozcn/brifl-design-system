import { Tooltip } from "@brifl/react";
import { CheckIcon, CopyIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";

import { useCopy } from "../lib/copy";
import type { Code } from "../lib/examples";
import { SiteIconButton } from "./icon-button";

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const [copied, copy] = useCopy();
  const label = copied ? "Copied" : "Copy code";
  return (
    <Tooltip content={label}>
      <SiteIconButton aria-label={label} onClick={() => copy(text)} className={className}>
        {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
      </SiteIconButton>
    </Tooltip>
  );
}

/** Code from this repository, highlighted by Shiki at build time. */
export function HighlightedCode({ html }: { html: string }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

export function CodeBlock({ source, html, title }: Code & { title: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-panel">
      <figcaption className="flex h-10 items-center justify-between border-b border-line pr-0.5 pl-4 font-mono text-xs text-quiet">
        {title}
        <CopyButton text={source} />
      </figcaption>
      <HighlightedCode html={html} />
    </figure>
  );
}
