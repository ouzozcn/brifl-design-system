import * as icons from "@brifl/icons";
import type { Icon } from "@brifl/icons";

import { useCopy } from "../lib/copy";

const all = Object.entries(icons) as [string, Icon][];

export default function IconGrid({ query }: { query: string }) {
  const [copied, copy] = useCopy();
  const words = query.toLowerCase().split(/\s+/);
  const found = all.filter(([name]) => words.every((word) => name.toLowerCase().includes(word)));
  return (
    <>
      <p role="status" className="mt-4 mb-4 text-sm text-quiet">
        {copied ? "Import copied" : `${found.length} icons`}
      </p>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-2">
        {found.map(([name, IconComponent]) => {
          const code = `import { ${name} } from "@brifl/icons";`;
          return (
            <li key={name}>
              <button
                type="button"
                onClick={() => copy(code)}
                className="focusable flex size-full cursor-pointer flex-col items-center gap-3 rounded-xl px-2 py-5 text-xs text-quiet transition-colors hover:bg-panel hover:text-ink"
              >
                <IconComponent size={24} className="text-ink" />
                <span className="[overflow-wrap:anywhere]">
                  {copied === code ? "Copied" : name.replace(/Icon$/, "")}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
