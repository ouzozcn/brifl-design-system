import { DocPage, Heading, Text } from "../layout/doc-page";
import type { TocItem } from "../layout/table-of-contents";
import { contrast } from "../lib/contrast";
import { useCopy } from "../lib/copy";
import { getPage } from "../lib/pages";
import { useDark } from "../lib/theme";
import { getColor, palette } from "../lib/tokens";

const page = getPage("color");

const white = "#ffffff";
const ink = getColor("color-brifl-ink");

const toc: TocItem[] = palette.map(({ title }) => ({ title }));

export function ColorPage() {
  const [copied, copy] = useCopy();
  const [dark] = useDark();
  return (
    <DocPage page={page} toc={toc}>
      <Text>
        Each color shows the more readable of white and dark text, with its contrast ratio. AA is the usual minimum for
        text, and AAA is stricter. AA Large is only enough for large text. The colors follow the theme of this website, so
        switch it to see the other ones.
      </Text>
      {palette.map(({ title, description, colors }) => (
        <section key={title}>
          <Heading>{title}</Heading>
          <Text>{description}</Text>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4">
            {colors.map(([token, name]) => {
              const value = getColor(token, dark ? "dark" : "light");
              return <Swatch key={token} name={name} value={value} copied={copied === value} onCopy={copy} />;
            })}
          </ul>
        </section>
      ))}
      <p role="status" className="sr-only">
        {copied && `Copied ${copied}`}
      </p>
    </DocPage>
  );
}

function Swatch({
  name,
  value,
  copied,
  onCopy,
}: {
  name: string;
  value: string;
  copied: boolean;
  onCopy: (value: string) => void;
}) {
  const text = contrast(value, white) >= contrast(value, ink) ? white : ink;
  const ratio = contrast(value, text);
  return (
    <li>
      <button
        type="button"
        aria-label={`Copy ${value}, ${name}`}
        onClick={() => onCopy(value)}
        style={{ background: value, color: text }}
        className="focusable flex h-24 w-full cursor-pointer items-end justify-between rounded-xl p-3 text-sm"
      >
        <span className="font-brifl text-2xl leading-none">Aa</span>
        {copied && "Copied"}
      </button>
      <p className="mt-2 text-sm font-medium">{name}</p>
      <p className="font-mono text-xs leading-relaxed text-quiet">
        {value}
        <br />
        {(Math.floor(ratio * 100) / 100).toFixed(2)} {getGrade(ratio)}
      </p>
    </li>
  );
}

/** The WCAG grade for normal text. */
function getGrade(ratio: number) {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  return ratio >= 3 ? "AA Large" : "Too low for text";
}
