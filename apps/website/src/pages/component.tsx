import type { ComponentType } from "react";
import componentProps from "virtual:component-props";

import { CodeBlock } from "../layout/code-block";
import { PageHeader, Section } from "../layout/page-parts";
import type { ComponentPage as Page } from "../lib/pages";

const previews = import.meta.glob<ComponentType>("../examples/*/*.tsx", { eager: true, import: "default" });
const codes = import.meta.glob<{ source: string; html: string }>("../examples/*/*.tsx", {
  eager: true,
  import: "default",
  query: "?example-code",
});

export function ComponentPage({ page }: { page: Page }) {
  return (
    <>
      <PageHeader title={page.title} description={page.description} />
      {page.examples.map(({ file, title, description }) => {
        const path = `../examples/${page.slug}/${file}.tsx`;
        const Preview = previews[path];
        const code = codes[path];
        if (!Preview || !code) throw new Error(`No example at ${path}`);
        return (
          <Section key={file} title={title} description={description}>
            <div className="overflow-hidden rounded-md border border-border">
              <div className="overflow-x-auto p-4 md:p-8">
                <Preview />
              </div>
              <details className="group border-t border-border bg-muted/50">
                <summary className="w-fit cursor-pointer rounded-sm px-4 py-3 text-sm text-info-strong outline-2 -outline-offset-2 outline-transparent select-none hover:underline focus-visible:outline-ring">
                  <span className="group-open:hidden">Show code</span>
                  <span className="hidden group-open:inline">Hide code</span>
                </summary>
                <CodeBlock {...code} />
              </details>
            </div>
          </Section>
        );
      })}
      <Props page={page} />
    </>
  );
}

function Props({ page }: { page: Page }) {
  if (page.exports.length === 0 && !page.baseUi) return null;
  const base = page.baseUi && (
    <>
      It also takes every prop of{" "}
      <a
        href={`https://base-ui.com/react/components/${page.baseUi}`}
        className="text-info-strong underline underline-offset-4"
      >
        the Base UI component
      </a>{" "}
      it is built on.
    </>
  );
  return (
    <Section title="Props" description={base}>
      {page.exports.map((name) => {
        const props = componentProps[name];
        if (!props) throw new Error(`No props found for ${name}`);
        return (
          <div key={name} className="flex flex-col gap-2">
            <h3 className="font-medium">{name}</h3>
            <dl className="divide-y divide-border rounded-md border border-border">
              {props.map((prop) => (
                <div key={prop.name} className="grid gap-x-6 gap-y-1 p-4 md:grid-cols-[10rem_1fr]">
                  <dt>
                    <code className="text-sm font-medium">{prop.name}</code>
                    {prop.required && <span className="ml-2 text-xs text-muted-foreground">required</span>}
                  </dt>
                  <dd className="flex min-w-0 flex-col gap-1 text-sm">
                    <code className="break-words text-muted-foreground">{formatType(prop.type)}</code>
                    {prop.description && <Description text={prop.description} />}
                    {isPlainValue(prop.defaultValue) && (
                      <p>
                        Default: <code>{prop.defaultValue}</code>
                      </p>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        );
      })}
    </Section>
  );
}

/** Text from code comments, where names are between backticks. */
function Description({ text }: { text: string }) {
  return (
    <p>
      {text.split("`").map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part))}
    </p>
  );
}

function formatType(type = "") {
  return type.replaceAll(/\s*\n\s*/g, " ").replace(/^\| /, "");
}

function isPlainValue(value: unknown): value is string {
  return typeof value === "string" && /^("|\d|true|false)/.test(value);
}
