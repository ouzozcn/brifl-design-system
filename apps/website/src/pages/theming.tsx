import { CodeBlock } from "../layout/code-block";
import { DocPage, Heading, Text } from "../layout/doc-page";
import { InlineCode } from "../layout/rich-text";
import type { TocItem } from "../layout/table-of-contents";
import { getPage } from "../lib/pages";
import { getColor } from "../lib/tokens";
import scoped from "../snippets/scoped.tsx?example-code";
import theme from "../snippets/theme.css?example-code";

const page = getPage("theming");

const groups: { title: string; tokens: [name: string, use: string][] }[] = [
  {
    title: "Surfaces and text",
    tokens: [
      ["background", "The page and the inside of fields"],
      ["foreground", "Text, and dark tooltips"],
      ["card", "Cards"],
      ["popover", "Light tooltips"],
      ["muted", "Quiet areas, and neutral buttons and list rows on hover"],
      ["muted-foreground", "Quiet text"],
      ["placeholder", "Placeholders and icons in fields"],
    ],
  },
  {
    title: "Actions",
    tokens: [
      ["primary", "Main buttons and selected controls"],
      ["primary-hover", "Main buttons on hover"],
      ["primary-active-border", "The edge of a pressed main button"],
      ["primary-foreground", "Text on the primary color"],
      ["accent-foreground", "The open tab"],
      ["secondary-foreground", "Labels of secondary and text buttons"],
      ["accent", "Chosen table rows and boxes"],
      ["accent-active", "Number buttons while pressed"],
      ["accent-strong", "The current page, chosen date ranges and blue tags"],
      ["disabled", "Disabled controls"],
      ["disabled-foreground", "Text on disabled controls"],
    ],
  },
  {
    title: "Lines and focus",
    tokens: [
      ["border", "Decorative lines"],
      ["border-strong", "Outlines of secondary buttons"],
      ["input", "Outlines of controls"],
      ["ring", "The focus ring"],
    ],
  },
  {
    title: "Status",
    tokens: ["success", "destructive", "warning", "info"].flatMap((name): [string, string][] => [
      [name, "Outlines and dots"],
      [`${name}-subtle`, "Backgrounds"],
      [`${name}-strong`, "Text, icons and bars, or a background for white text"],
    ]),
  },
];

const toc: TocItem[] = [
  { title: "Change the theme" },
  { title: "Theme one area" },
  { title: "Variables" },
  ...groups.map(({ title }) => ({ title, nested: true })),
];

export function ThemingPage() {
  return (
    <DocPage page={page} toc={toc}>
      <Text>
        Components take their colors from CSS variables. The names match shadcn/ui, so blocks made for it pick up the
        brifl look.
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
      {groups.map(({ title, tokens }) => (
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
