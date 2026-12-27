import { getApi } from "./api";
import { getCode } from "./examples";
import { components, type ComponentPage } from "./pages";

const code = (page: ComponentPage, file: string) => `\`\`\`tsx\n${getCode(page, file).source}\n\`\`\``;
const cell = (text: string) => text.replaceAll("|", "\\|").replaceAll("\n", " ");

/** A component's page as Markdown, for people who paste it into an AI assistant. */
export function getMarkdown(page: ComponentPage) {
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
  if (page.yourPart) {
    blocks.push("## Accessibility: your part", page.yourPart.map((text) => `- ${text}`).join("\n"));
  }
  blocks.push("## Examples");
  for (const { file, title, description } of page.examples) {
    blocks.push(`### ${title}`);
    if (description) blocks.push(description);
    blocks.push(code(page, file));
  }
  blocks.push("## API reference");
  if (page.baseUi) {
    blocks.push(`Built on Base UI: https://base-ui.com/react/components/${page.baseUi}.md`);
  }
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
  return `${blocks.join("\n\n")}\n`;
}

/** The index that AI assistants look for at /llms.txt. */
export function getLlmsIndex(summary: string) {
  const links = components.map(({ slug, title, description }) => `- [${title}](/${slug}.md): ${description}`);
  return `# brifl design system\n\n> ${summary}\n\n## Components\n\n${links.join("\n")}\n`;
}
