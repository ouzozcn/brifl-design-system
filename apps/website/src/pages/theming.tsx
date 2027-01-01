import { CodeBlock } from "../layout/code-block";
import { DocPage, Heading, Text } from "../layout/doc-page";
import { InlineCode } from "../layout/rich-text";
import type { TocItem } from "../layout/table-of-contents";
import { getPage } from "../lib/pages";
import { getColor, themeGroups } from "../lib/tokens";
import scoped from "../snippets/scoped.tsx?example-code";
import theme from "../snippets/theme.css?example-code";

const page = getPage("theming");

const toc: TocItem[] = [
  { title: "Change the theme" },
  { title: "Theme one area" },
  { title: "Variables" },
  ...themeGroups.map(({ title }) => ({ title, nested: true })),
];

export function ThemingPage() {
  return (
    <DocPage page={page} toc={toc}>
      <Text>
        Components take their colors from CSS variables. The names match shadcn/ui, so blocks made for it pick up the
        brifl UI look.
      </Text>

      <Heading>Change the theme</Heading>
      <Text>Set the variables after the import. You only need the ones you want to change.</Text>
      <CodeBlock title="app.css" {...theme} />

      <Heading>Theme one area</Heading>
      <Text>Set the variables on any element, and the components inside it follow.</Text>
      <CodeBlock title="teal-area.tsx" {...scoped} />

      <Heading>Variables</Heading>
      <Text>
        Each one is also a Tailwind color, such as <InlineCode>bg-primary</InlineCode>.
      </Text>
      {themeGroups.map(({ title, tokens }) => (
        <section key={title}>
          <Heading level={3}>{title}</Heading>
          <ul className="divide-y divide-line border-y border-line text-sm">
            {tokens.map(([name, use]) => (
              <li key={name} className="grid grid-cols-[1.5rem_1fr] items-center gap-x-3 py-2.5 sm:grid-cols-[1.5rem_14rem_1fr]">
                <span
                  aria-hidden
                  className="size-6 rounded-md border border-line bg-white"
                  style={{ backgroundImage: `linear-gradient(${getColor(name)}, ${getColor(name)})` }}
                />
                <code className="font-mono text-[0.8125rem]">--{name}</code>
                <span className="text-quiet max-sm:col-start-2">{use}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </DocPage>
  );
}
