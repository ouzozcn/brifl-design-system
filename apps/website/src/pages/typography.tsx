import { DocPage, Heading, Text } from "../layout/doc-page";
import type { TocItem } from "../layout/table-of-contents";
import { getPage } from "../lib/pages";
import { textStyles } from "../lib/tokens";

const page = getPage("typography");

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
        {textStyles.map(({ name, className, weight, size, line }) => (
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
