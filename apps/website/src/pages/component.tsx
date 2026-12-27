import { ArrowUpRightIcon, CheckIcon, CopyIcon, FileTextIcon } from "@phosphor-icons/react";
import type { ComponentProp } from "virtual:component-props";

import { CodeBlock } from "../layout/code-block";
import { DocPage, Heading, Text } from "../layout/doc-page";
import { ExampleFrame } from "../layout/example-frame";
import { InlineCode, linkStyle, RichText } from "../layout/rich-text";
import type { TocItem } from "../layout/table-of-contents";
import { getApi } from "../lib/api";
import { useCopy } from "../lib/copy";
import { getCode, getPreview, getPreviewPath } from "../lib/examples";
import { getMarkdown } from "../lib/markdown";
import type { ComponentPage as Page } from "../lib/pages";

export function ComponentPage({ page }: { page: Page }) {
  const api = getApi(page);
  return (
    <DocPage wide page={page} toc={getToc(page)} actions={<Actions page={page} />}>
      <ExampleFrame {...getExample(page, "demo")} title={page.title} tall />

      <Heading>Usage</Heading>
      <CodeBlock title="tsx" {...getCode(page, "usage")} />
      <ul className="mt-6 flex max-w-2xl list-disc flex-col gap-2 pl-5 leading-relaxed text-quiet marker:text-line">
        {page.guidelines.map((text) => (
          <li key={text}>
            <RichText text={text} />
          </li>
        ))}
      </ul>

      <Heading>Examples</Heading>
      {page.examples.map(({ file, title, description }) => (
        <section key={file}>
          <Heading level={3}>{title}</Heading>
          {description && (
            <Text>
              <RichText text={description} />
            </Text>
          )}
          <ExampleFrame {...getExample(page, file)} title={title} />
        </section>
      ))}

      {page.keyboard && (
        <>
          <Heading>Keyboard</Heading>
          <dl className="divide-y divide-line border-y border-line text-sm">
            {page.keyboard.map(([key, action]) => (
              <div key={key} className="flex items-center gap-4 py-3">
                <dt className="w-28 shrink-0">
                  <kbd className="rounded-md border border-line bg-panel px-2 py-1 font-mono text-xs">{key}</kbd>
                </dt>
                <dd className="text-quiet">{action}</dd>
              </div>
            ))}
          </dl>
        </>
      )}

      <Heading>API reference</Heading>
      <Text>
        {page.otherProps === "none" && "These are all the props."}
        {page.otherProps === "element" || (!page.otherProps && !page.baseUi)
          ? "Other props go to the HTML element."
          : null}
        {page.baseUi && !page.otherProps && (
          <>
            Props of{" "}
            <a href={getBaseUiLink(page.baseUi)} className={linkStyle}>
              the Base UI component
            </a>{" "}
            work too. These are the ones that brifl adds.
          </>
        )}
      </Text>
      {api.map(({ name, description, props }) => (
        <section key={name}>
          <Heading level={3}>{name}</Heading>
          <Text>
            <RichText text={description} />
          </Text>
          {props.length > 0 && <PropTable name={name} props={props} />}
        </section>
      ))}
    </DocPage>
  );
}

const getExample = (page: Page, file: string) => ({
  preview: getPreview(page, file),
  code: getCode(page, file),
  path: getPreviewPath(page, file),
});

function getToc({ examples, keyboard, parts }: Page): TocItem[] {
  return [
    { title: "Usage" },
    { title: "Examples" },
    ...examples.map(({ title }) => ({ title, nested: true })),
    ...(keyboard ? [{ title: "Keyboard" }] : []),
    { title: "API reference" },
    ...parts.map((part) => ({ title: typeof part === "string" ? part : part.name, nested: true })),
  ];
}

const getBaseUiLink = (slug: string) => `https://base-ui.com/react/components/${slug}`;

const action =
  "focusable flex cursor-pointer items-center gap-1.5 rounded-sm text-sm font-medium text-ink transition-colors hover:text-brand";

function Actions({ page }: { page: Page }) {
  const [copied, copy] = useCopy();
  return (
    <>
      <button type="button" onClick={() => copy(getMarkdown(page))} className={action}>
        {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        {copied ? "Copied" : "Copy page"}
      </button>
      {/* The preview is one HTML file, so it has no Markdown files next to it. */}
      {import.meta.env.MODE !== "preview" && (
        <a href={`/${page.slug}.md`} className={action}>
          <FileTextIcon size={16} /> View as Markdown
        </a>
      )}
      {page.baseUi && (
        <a href={getBaseUiLink(page.baseUi)} className={action}>
          Base UI docs <ArrowUpRightIcon size={16} />
        </a>
      )}
    </>
  );
}

function PropTable({ name, props }: { name: string; props: ComponentProp[] }) {
  return (
    <table className="w-full border-collapse overflow-hidden text-left text-sm max-md:block">
      <caption className="sr-only">Props of {name}</caption>
      <thead className="max-md:sr-only">
        <tr className="border-b border-line text-quiet">
          <th className="w-40 py-2 pr-4 font-medium">Prop</th>
          <th className="py-2 pr-4 font-medium">Type</th>
          <th className="w-28 py-2 font-medium">Default</th>
        </tr>
      </thead>
      <tbody className="max-md:block">
        {props.map((prop) => (
          <tr key={prop.name} className="border-b border-line align-top max-md:block max-md:py-3">
            <th scope="row" className="py-3 pr-4 font-normal max-md:block max-md:p-0">
              <code className="font-mono text-[0.8125rem] font-medium text-brand">{prop.name}</code>
              {prop.required && <span className="block text-xs text-quiet max-md:ml-2 max-md:inline">Required</span>}
            </th>
            <td className="py-3 pr-4 max-md:block max-md:py-1">
              <code className="font-mono text-[0.8125rem] [overflow-wrap:anywhere]">{prop.type}</code>
              {prop.description && (
                <p className="mt-1.5 leading-relaxed text-quiet">
                  <RichText text={prop.description} />
                </p>
              )}
            </td>
            <td className="py-3 text-quiet max-md:block max-md:p-0">
              {prop.defaultValue ? (
                <>
                  <span className="md:hidden">Default: </span>
                  <InlineCode>{prop.defaultValue}</InlineCode>
                </>
              ) : (
                <span aria-label="No default" className="max-md:hidden">
                  –
                </span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
