import { getApi } from "./api";
import { getCode } from "./code";
import type { ComponentPage } from "./pages";
import { downloads, isReleased, siteUrl } from "./site";

const code = (page: ComponentPage, file: string) => `\`\`\`tsx\n${getCode(page, file).source}\n\`\`\``;
const cell = (text: string) => text.replaceAll("|", "\\|").replaceAll("\n", " ");

/** Turns a link such as `/button` or `/form#field` into one that works outside the website. */
export type LinkTo = (slug: string, hash: string) => string;

const linkToSite: LinkTo = (slug, hash) => `${siteUrl}/${slug}.md${hash}`;

/** Text from `pages.ts`, with its links to other pages replaced. */
export function replaceLinks(text: string, linkTo: LinkTo) {
  return text.replaceAll(/\]\(\/([\w-]+)(#[\w-]+)?\)/g, (_, slug: string, hash = "") => `](${linkTo(slug, hash)})`);
}

/**
 * Says what brifl UI is, for an assistant that gets only this page. `index` is the address of the list of all pages.
 */
export function getIntroduction(subject: string, index: string) {
  const setup = isReleased
    ? "Install it with `npm install @brifl/react @phosphor-icons/react`."
    : "The package is not on npm yet. After the first release, install it with `npm install @brifl/react @phosphor-icons/react`.";
  return [
    "## About brifl UI",
    `${subject} of brifl UI, an open-source library of accessible React components, built on Base UI and Tailwind CSS. brifl UI looks calm and friendly: white surfaces, one blue for main actions, rounded corners, the Readex Pro typeface and Phosphor icons.`,
    [
      `- **Setup:** brifl UI needs React 19. ${setup} With Tailwind CSS 4, import \`@brifl/react/theme.css\` after \`tailwindcss\`. Without Tailwind, import \`@brifl/react/styles.css\` instead. See [Installation](/installation).`,
      "- **Code:** import every component from `@brifl/react`. brifl UI is not shadcn/ui, so names and props can differ. Use only the props on these pages and those of Base UI. To render another element, use `render`, not `asChild`.",
      "- **Look:** use the theme's colors, such as `bg-primary`, instead of hex values. See [Theming](/theming).",
      `- **Mockups without React:** use the [design guide](${siteUrl}/${downloads.design}), which has the colors, type and sizes.`,
      `- **Everything else:** the [list of all components and rules](${index}).`,
    ].join("\n"),
  ].join("\n\n");
}

export const siteIndex = `${siteUrl}/llms.txt`;

/** A component's page as Markdown, for AI assistants. Without an `index` it has no introduction. */
export function getMarkdown(page: ComponentPage, linkTo = linkToSite, index: string | null = siteIndex) {
  const blocks = [
    `# ${page.title}`,
    page.description,
    ...(index ? [getIntroduction(`${page.title} is part`, index)] : []),
    "## Example",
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
    "## More examples",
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
  if (baseUi && !otherProps) return "The tables list the props that brifl UI adds. Props of the Base UI component work too.";
  return "The tables list the props that brifl UI adds. Other props go to the HTML element.";
}
