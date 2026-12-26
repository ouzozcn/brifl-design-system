import { CheckIcon, CopyIcon } from "@brifl/icons";
import { IconButton } from "@brifl/react";

import { useCopy } from "../lib/copy";

export function CodeBlock({ source, html }: { source: string; html: string }) {
  const [copied, copy] = useCopy();
  return (
    <div className="relative">
      {/* The HTML comes from Shiki at build time, from files in this repository. */}
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <IconButton
        size="sm"
        variant="secondary"
        aria-label={copied ? "Copied" : "Copy code"}
        onClick={() => copy(source)}
        className="absolute top-2 right-2 bg-background hover:bg-muted"
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </IconButton>
    </div>
  );
}
