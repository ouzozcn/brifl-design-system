import { DocPage, Heading, Text } from "../layout/doc-page";
import type { TocItem } from "../layout/table-of-contents";
import { getPage } from "../lib/pages";

const page = getPage("typography");

const styles = [
  { name: "Heading One", className: "text-heading-1", weight: 600, size: 48, line: 56 },
  { name: "Heading Two", className: "text-heading-2", weight: 500, size: 40, line: 48 },
  { name: "Heading Three", className: "text-heading-3", weight: 500, size: 32, line: 40 },
  { name: "Heading Four", className: "text-heading-4", weight: 500, size: 24, line: 32 },
  { name: "Large text", className: "text-xl", weight: 400, size: 20, line: 28 },
  { name: "Body text", className: "text-base", weight: 400, size: 16, line: 24 },
  { name: "Data text", className: "text-sm", weight: 400, size: 14, line: 20 },
  { name: "Small text", className: "text-xs", weight: 400, size: 12, line: 16 },
];

const toc: TocItem[] = [{ title: "Typeface" }, { title: "Styles" }];

export function TypographyPage() {
  return (
    <DocPage page={page} toc={toc}>
      <Heading>Typeface</Heading>
      <div className="canvas flex items-center gap-x-10 gap-y-4 rounded-xl border border-line p-6 max-sm:flex-col max-sm:items-start md:p-10">
        <p aria-hidden className="text-[7rem] leading-none md:text-[9rem]">
          Aa
        </p>
        <div className="min-w-0">
          <p className="mb-2 text-heading-4">Readex Pro</p>
          <p className="leading-relaxed break-all text-muted-foreground">
            ABCÇDEFGĞHIİJKLMNOÖPQRSŞTUÜVWXYZ abcçdefgğhıijklmnoöpqrsştuüvwxyz 1234567890 ?!()[]&@%$€₺
          </p>
        </div>
      </div>
      <Heading>Styles</Heading>
      <Text>Each style is a Tailwind class. The size and line height are in pixels.</Text>
      <ul className="divide-y divide-line border-y border-line">
        {styles.map(({ name, className, weight, size, line }) => (
          <li key={name} className="flex items-baseline justify-between gap-x-6 gap-y-2 py-5 max-md:flex-col">
            <p className={`font-brifl ${className}`}>{name}</p>
            <p className="shrink-0 font-mono text-xs text-quiet md:text-right">
              <span className="text-ink">{className}</span>
              <br />
              {size}/{line}, weight {weight}
            </p>
          </li>
        ))}
      </ul>
    </DocPage>
  );
}
