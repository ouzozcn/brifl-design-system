import { CheckOneIcon, CloseOneIcon, CopyIcon } from "@brifl/icons";
import themeCss from "@brifl/react/theme.css?raw";
import type { ReactNode } from "react";

import { PageHeader, Section } from "../layout/page-parts";
import { contrast } from "../lib/contrast";
import { useCopy } from "../lib/copy";
import { foundations } from "../lib/pages";

const page = foundations[1]!;

const values = new Map(
  [...themeCss.matchAll(/^\s*--([\w-]+):\s*(#[0-9a-f]{6});/gm)].map((match) => [match[1]!, match[2]!]),
);

const primary = [
  ["color-brifl-blue", "Cerulean Blue"],
  ["color-brifl-sky", "Dodger Blue"],
  ["color-brifl-green", "Medium Sea Green"],
  ["color-brifl-red", "Radical Red"],
  ["color-brifl-orange", "Orange"],
  ["color-brifl-purple", "Purple"],
  ["color-brifl-pink", "Pink"],
  ["color-brifl-yellow", "Yellow"],
] as const;

const readable = [
  ["info-strong", "Info text"],
  ["success-strong", "Success text"],
  ["destructive-strong", "Error text"],
  ["warning-strong", "Warning text"],
  ["foreground", "Text"],
  ["muted-foreground", "Quiet text"],
  ["placeholder", "Placeholder"],
] as const;

const secondary = Array.from(
  { length: 12 },
  (_, index) => [`color-brifl-secondary-${index + 1}`, `Secondary ${index + 1}`] as const,
);

export function ColorPage() {
  const [copied, copy] = useCopy();
  const groups = [
    { title: "Primary system colors", colors: primary },
    {
      title: "Readable shades",
      description: "Darker shades for text. They were added to the 2019 palette.",
      colors: readable,
    },
    { title: "Secondary colors", colors: secondary },
  ];
  return (
    <>
      <PageHeader title={page.title} description={page.description} />
      {groups.map(({ title, description, colors }) => (
        <Section key={title} title={title} description={description}>
          <ul className="flex flex-col gap-6">
            {colors.map(([token, name]) => (
              <ColorRow
                key={token}
                name={name}
                value={values.get(token)!}
                copied={copied === values.get(token)}
                onCopy={copy}
              />
            ))}
          </ul>
        </Section>
      ))}
      <p role="status" className="sr-only">
        {copied && `Copied ${copied}`}
      </p>
    </>
  );
}

function ColorRow({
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
  const white = contrast(value, "#ffffff");
  const dark = contrast(value, "#313131");
  const text = white >= dark ? "#ffffff" : "#313131";
  const ratio = Math.max(white, dark);
  return (
    <li className="flex overflow-hidden rounded-md shadow-soft max-lg:flex-col">
      <button
        type="button"
        aria-label={`Copy ${value}, ${name}`}
        onClick={() => onCopy(value)}
        style={{ background: value, color: text }}
        className="relative flex h-28 shrink-0 cursor-pointer items-center justify-center text-2xl uppercase outline-2 -outline-offset-4 outline-transparent focus-visible:outline-current lg:w-64"
      >
        {copied ? <span className="normal-case">Copied</span> : value}
        <CopyIcon size={16} className="absolute right-2 bottom-2" />
      </button>
      <dl className="grid flex-1 grid-cols-2 items-center gap-6 p-6 sm:grid-cols-4">
        <Fact label="Name">{name}</Fact>
        <Fact label="Normal text">
          <Grade level="AA" passes={ratio >= 4.5} />
          <Grade level="AAA" passes={ratio >= 7} />
        </Fact>
        <Fact label="Large text">
          <Grade level="AA" passes={ratio >= 3} />
          <Grade level="AAA" passes={ratio >= 4.5} />
        </Fact>
        <Fact label={`Ratio with ${text === "#ffffff" ? "white" : "dark"}`}>
          {(Math.floor(ratio * 100) / 100).toFixed(2)}:1
        </Fact>
      </dl>
    </li>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="flex gap-4">{children}</dd>
    </div>
  );
}

function Grade({ level, passes }: { level: string; passes: boolean }) {
  return (
    <span className="flex items-center gap-1">
      {level}
      {passes ? (
        <CheckOneIcon size={16} className="text-success-strong" />
      ) : (
        <CloseOneIcon size={16} className="text-destructive-strong" />
      )}
      <span className="sr-only">{passes ? "passes" : "fails"}</span>
    </span>
  );
}
