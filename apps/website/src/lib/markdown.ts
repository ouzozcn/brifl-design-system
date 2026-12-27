import { getApi } from "./api";
import { getCode } from "./code";
import type { ComponentPage } from "./pages";
import { siteUrl } from "./site";

const code = (page: ComponentPage, file: string) => `\`\`\`tsx\n${getCode(page, file).source}\n\`\`\``;
const cell = (text: string) => text.replaceAll("|", "\\|").replaceAll("\n", " ");

/** Turns a link such as `/button` or `/form#field` into one that works outside the website. */
export type LinkTo = (slug: string, hash: string) => string;

const linkToSite: LinkTo = (slug, hash) => `${siteUrl}/${slug}.md${hash}`;

/** Text from `pages.ts`, with its links to other pages replaced. */
export function replaceLinks(text: string, linkTo: LinkTo) {
  return text.replaceAll(/\]\(\/([\w-]+)(#[\w-]+)?\)/g, (_, slug: string, hash = "") => `](${linkTo(slug, hash)})`);
}

/** A component's page as Markdown, for AI assistants. */
export function getMarkdown(page: ComponentPage, linkTo = linkToSite) {
  const blocks = [
    `# ${page.title}`,
    page.description,
    code(page, "demo"),
    "## Usage",
    code(page, "usage"),
    page.guidelines.map((text) => `- ${text}`).join("\n"),
  ];
  if (page.keyboard) {
    blocks.push(
      "## Keyboard",
      ["| Key | Action |", "| --- | --- |", ...page.keyboard.map((row) => `| ${row.join(" | ")} |`)].join("\n"),
    );
  }
  blocks.push(
    "## Accessibility: your part",
    page.yourPart.map((text) => `- ${text}`).join("\n"),
    "## Examples",
  );
  for (const { file, title, description } of page.examples) {
    blocks.push(`### ${title}`);
    if (description) blocks.push(description);
    blocks.push(code(page, file));
  }
  blocks.push("## API reference");
  if (page.baseUi) {
    blocks.push(`Built on Base UI: https://base-ui.com/react/components/${page.baseUi}.md`);
  }
  blocks.push(getOtherProps(page));
  for (const { name, description, props } of getApi(page)) {
    blocks.push(`### ${name}`, description);
    if (props.length === 0) continue;
    blocks.push(
      [
        "| Prop | Type | Default | Description |",
        "| --- | --- | --- | --- |",
        ...props.map(
          (prop) =>
            `| \`${prop.name}\`${prop.required ? " (required)" : ""} | \`${cell(prop.type)}\` | ${prop.defaultValue ? `\`${prop.defaultValue}\`` : "-"} | ${cell(prop.description)} |`,
        ),
      ].join("\n"),
    );
  }
  return `${replaceLinks(blocks.join("\n\n"), linkTo)}\n`;
}

function getOtherProps({ baseUi, otherProps }: ComponentPage) {
  if (otherProps === "none") return "The tables list every prop.";
  if (baseUi && !otherProps) return "The tables list the props that brifl adds. Props of the Base UI component work too.";
  return "The tables list the props that brifl adds. Other props go to the HTML element.";
}
