import { PageHeader, Section } from "../layout/page-parts";
import { foundations } from "../lib/pages";

const page = foundations[2]!;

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

export function TypographyPage() {
  return (
    <>
      <PageHeader title={page.title} description={page.description} />
      <div className="flex items-center gap-12 max-lg:flex-col max-lg:items-start">
        <p aria-hidden className="text-[12rem] leading-none md:text-[17rem]">
          Aa
        </p>
        <div className="min-w-0">
          <p className="mb-2 text-heading-3 font-normal">Readex Pro</p>
          <p className="text-heading-4 leading-relaxed font-normal break-all text-muted-foreground">
            ABCÇDEFGĞHIİJKLMNOÖPQRSŞTUÜVWXYZ abcçdefgğhıijklmnoöpqrsştuüvwxyz 1234567890 ?!()[]&@%$€₺
          </p>
        </div>
      </div>
      <Section title="Styles">
        <ul className="flex flex-col divide-y divide-border">
          {styles.map(({ name, className, weight, size, line }) => (
            <li key={name} className="grid items-center gap-x-6 gap-y-2 py-6 lg:grid-cols-[1fr_24rem]">
              <p className={className}>{name}</p>
              <p className="grid grid-cols-[9rem_1fr] gap-x-6 text-sm text-muted-foreground">
                <code>{className}</code>
                <span>
                  {weight}, {size} px ({size / 16} rem), line height {line} px
                </span>
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
