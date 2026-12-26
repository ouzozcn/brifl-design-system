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
      <p role="status" className="text-sm text-muted-foreground">
        {copied ? "Import copied" : `${found.length} icons`}
      </p>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-2">
        {found.map(([name, IconComponent]) => {
          const code = `import { ${name} } from "@brifl/icons";`;
          return (
            <li key={name}>
              <button
                type="button"
                onClick={() => copy(code)}
                className="flex size-full cursor-pointer flex-col items-center gap-3 rounded-md px-2 py-5 text-xs outline-2 outline-transparent hover:bg-accent focus-visible:outline-ring"
              >
                <IconComponent size={24} />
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
