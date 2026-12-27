import type { ReactNode } from "react";
import { Link } from "react-router";

import { CodeBlock, CopyButton } from "../layout/code-block";
import { DocPage, Heading, ReleaseNote, Text } from "../layout/doc-page";
import { InlineCode, linkStyle } from "../layout/rich-text";
import type { TocItem } from "../layout/table-of-contents";
import { getPage } from "../lib/pages";
import { repository, siteUrl } from "../lib/site";
import agents from "../snippets/agents.md?example-code";

const page = getPage("ai");

const toc: TocItem[] = [
  { title: "Install the skill" },
  { title: "Or add a note to your project" },
  { title: "In a chat app" },
  { title: "What assistants can read" },
];

const files: [path: string, use: string][] = [
  ["/llms.txt", "The rules, and a list of every page"],
  ["/llms-full.txt", "All the documentation in one file"],
  ["/button.md", "One page. Add .md to the address of any component or guide"],
];

export function AiPage() {
  return (
    <DocPage page={page} toc={toc}>
      <ReleaseNote>
        Assistants can read these pages now. The code they write will run after the first release.
      </ReleaseNote>

      <Heading>Install the skill</Heading>
      <Text>
        A skill is a short guide that an assistant opens when a task needs it. This one teaches it how brifl works, and
        where to look up each component. Run this in your project, and choose the assistants you use.
      </Text>
      <Command>{`npx skills add ${repository}`}</Command>
      <p className="mt-4 mb-4 max-w-2xl leading-relaxed text-pretty text-quiet">
        It works with Claude Code, Codex, Gemini CLI and most other coding assistants. Then ask for what you need:
      </p>
      <Command>Build a settings page with brifl</Command>

      <Heading>Or add a note to your project</Heading>
      <Text>
        The package includes this documentation, so an assistant can read the pages of the version you have. Without the
        skill, tell it where they are.
      </Text>
      <CodeBlock title="AGENTS.md" {...agents} />
      <ul className="mt-6 flex max-w-2xl list-disc flex-col gap-2 pl-5 leading-relaxed text-quiet marker:text-line">
        <li>
          Codex reads <InlineCode>AGENTS.md</InlineCode>.
        </li>
        <li>
          Claude Code reads <InlineCode>CLAUDE.md</InlineCode>. Without one, it reads{" "}
          <InlineCode>AGENTS.md</InlineCode>.
        </li>
        <li>
          Gemini CLI reads <InlineCode>GEMINI.md</InlineCode>.
        </li>
      </ul>

      <Heading>In a chat app</Heading>
      <Text>
        Every component page has a <strong className="font-medium text-ink">Copy page</strong> button. Paste the page
        into Claude, ChatGPT or Gemini, and ask your question below it. If the assistant can open links, start with this:
      </Text>
      <Command>{`Read ${siteUrl}/llms.txt, then help me build a form with brifl.`}</Command>

      <Heading>What assistants can read</Heading>
      <Text>Plain text versions of this website, which are made from the same source.</Text>
      <ul className="divide-y divide-line border-y border-line text-sm">
        {files.map(([path, use]) => (
          <li key={path} className="grid gap-x-3 gap-y-1 py-2.5 sm:grid-cols-[14rem_1fr]">
            <span>
              <a href={`${siteUrl}${path}`} className={`${linkStyle} font-mono text-[0.8125rem]`}>
                {path}
              </a>
            </span>
            <span className="text-quiet">{use}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-quiet">
        Next, see{" "}
        <Link to="/components" className={linkStyle}>
          all components
        </Link>
        .
      </p>
    </DocPage>
  );
}

/** One line to copy, such as a command or a message to an assistant. */
function Command({ children }: { children: string }): ReactNode {
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-panel py-1.5 pr-1.5 pl-4">
      <code className="min-w-0 font-mono text-[0.8125rem] [overflow-wrap:anywhere]">{children}</code>
      <CopyButton text={children} />
    </div>
  );
}
