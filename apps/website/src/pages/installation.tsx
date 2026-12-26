import { Tabs } from "@base-ui/react/tabs";
import { Link } from "react-router";

import { CodeBlock, CopyButton } from "../layout/code-block";
import { DocPage, Heading, Text } from "../layout/doc-page";
import { InlineCode, linkStyle } from "../layout/rich-text";
import type { TocItem } from "../layout/table-of-contents";
import { getPage } from "../lib/pages";
// oxlint-disable-next-line import/default -- the snippet only has imports
import noTailwind from "../snippets/no-tailwind.tsx?example-code";
import setup from "../snippets/setup.css?example-code";
import usage from "../snippets/usage.tsx?example-code";

const page = getPage("installation");

const toc: TocItem[] = [
  { title: "Requirements" },
  { title: "Install the packages" },
  { title: "Add the styles" },
  { title: "With Tailwind CSS", nested: true },
  { title: "Without Tailwind CSS", nested: true },
  { title: "Use a component" },
];

export function InstallationPage() {
  return (
    <DocPage page={page} toc={toc}>
      <p className="rounded-xl border border-line bg-panel px-4 py-3 text-sm leading-relaxed">
        <strong className="font-medium">brifl is not on npm yet.</strong>{" "}
        <span className="text-quiet">These steps will work after the first release.</span>
      </p>

      <Heading>Requirements</Heading>
      <Text>React 19. Tailwind CSS 4 is optional, because the package also has a ready-made stylesheet.</Text>

      <Heading>Install the packages</Heading>
      <Text>
        <InlineCode>@brifl/react</InlineCode> has the components and <InlineCode>@phosphor-icons/react</InlineCode> the
        icons.
      </Text>
      <InstallCommand />

      <Heading>Add the styles</Heading>
      <Heading level={3}>With Tailwind CSS</Heading>
      <Text>Import the theme after Tailwind, in your main stylesheet.</Text>
      <CodeBlock title="app.css" {...setup} />
      <Heading level={3}>Without Tailwind CSS</Heading>
      <Text>Import the ready-made stylesheet once, where your app starts.</Text>
      <CodeBlock title="main.tsx" {...noTailwind} />

      <Heading>Use a component</Heading>
      <CodeBlock title="create-brief.tsx" {...usage} />
      <p className="mt-6 text-quiet">
        Next, see{" "}
        <Link to="/components" className={linkStyle}>
          all components
        </Link>{" "}
        or{" "}
        <Link to="/theming" className={linkStyle}>
          change the theme
        </Link>
        .
      </p>
    </DocPage>
  );
}

const commands = [
  ["pnpm", "pnpm add"],
  ["npm", "npm install"],
  ["yarn", "yarn add"],
  ["bun", "bun add"],
] as const;

function InstallCommand() {
  return (
    <Tabs.Root defaultValue="pnpm" className="overflow-hidden rounded-xl border border-line bg-panel">
      <Tabs.List aria-label="Package manager" className="flex gap-1 border-b border-line px-2">
        {commands.map(([name]) => (
          <Tabs.Tab
            key={name}
            value={name}
            className="focusable -mb-px h-10 cursor-pointer border-b-2 border-transparent px-2 font-mono text-xs text-quiet -outline-offset-2 transition-colors hover:text-ink data-active:border-brand data-active:text-ink"
          >
            {name}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {commands.map(([name, command]) => {
        const text = `${command} @brifl/react @phosphor-icons/react`;
        return (
          <Tabs.Panel
            key={name}
            value={name}
            className="focusable flex items-center justify-between gap-2 py-1.5 pr-1.5 pl-4 -outline-offset-2"
          >
            <code className="overflow-x-auto font-mono text-[0.8125rem] whitespace-nowrap">{text}</code>
            <CopyButton text={text} />
          </Tabs.Panel>
        );
      })}
    </Tabs.Root>
  );
}
