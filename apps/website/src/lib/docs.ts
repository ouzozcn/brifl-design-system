// The documentation as Markdown files. Only the build uses this, so that visitors do not download it.
import skill from "../../../../skills/build-ui-with-brifl/SKILL.md?raw";
// oxlint-disable-next-line import/default -- the snippet has no default export
import icons from "../snippets/icons.tsx?example-code";
// oxlint-disable-next-line import/default -- the snippet only has imports
import noTailwind from "../snippets/no-tailwind.tsx?example-code";
import scoped from "../snippets/scoped.tsx?example-code";
import setup from "../snippets/setup.css?example-code";
import theme from "../snippets/theme.css?example-code";
import usage from "../snippets/usage.tsx?example-code";
import { getMarkdown, type LinkTo, replaceLinks } from "./markdown";
import { type ComponentPage, components, foundations, getPage, guides, home, type PlainPage } from "./pages";
import { isReleased, siteUrl } from "./site";
import { getColor, palette, textStyles, themeGroups } from "./tokens";

const css = ({ source }: { source: string }) => `\`\`\`css\n${source}\n\`\`\``;
const tsx = ({ source }: { source: string }) => `\`\`\`tsx\n${source}\n\`\`\``;
const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => "---"), ...rows].map((row) => `| ${row.join(" | ")} |`).join("\n");

const releaseNote = isReleased ? [] : ["> brifl is not on npm yet. Installing it will work after the first release."];

/** The pages that are not about one component. Their text is close to the website's, which has more to look at. */
const guideBlocks: Record<string, string[]> = {
  installation: [
    ...releaseNote,
    "brifl needs React 19. Tailwind CSS 4 is optional.",
    "```sh\nnpm install @brifl/react @phosphor-icons/react\n```",
    "## With Tailwind CSS",
    "Import the theme after Tailwind, in the main stylesheet.",
    css(setup),
    "## Without Tailwind CSS",
    "Import the ready-made stylesheet once, where the app starts. It only has the classes that brifl uses itself, so Tailwind classes in your own code do nothing.",
    tsx(noTailwind),
    "## Use a component",
    tsx(usage),
  ],
  theming: [
    "Components take their colors from CSS variables. The names match shadcn/ui. There is no dark theme.",
    "## Change the theme",
    "Set the variables after the import. You only need the ones you want to change.",
    css(theme),
    "## Theme one area",
    "Set the variables on any element, and the components inside it follow.",
    tsx(scoped),
    "## Variables",
    "Each one is also a Tailwind color, such as `bg-primary`.",
    ...themeGroups.flatMap(({ title, tokens }) => [
      `### ${title}`,
      table(
        ["Variable", "Default", "Use"],
        tokens.map(([name, use]) => [`\`--${name}\``, `\`${getColor(name)}\``, use]),
      ),
    ]),
  ],
  color: palette.flatMap(({ title, description, colors }) => [
    `## ${title}`,
    description,
    table(
      ["Name", "Tailwind color", "Value"],
      colors.map(([token, name]) => [name, `\`${token.replace(/^color-/, "")}\``, `\`${getColor(token)}\``]),
    ),
  ]),
  typography: [
    "The typeface is Readex Pro. Import `@brifl/react/font.css` to load it, and use `font-brifl` for your own text.",
    table(
      ["Style", "Tailwind class", "Size / line height", "Weight"],
      textStyles.map(({ name, className, size, line, weight }) => [
        name,
        `\`${className}\``,
        `${size} / ${line} px`,
        `${weight}`,
      ]),
    ),
  ],
  icons: [
    "Icons come from `@phosphor-icons/react`, and their names end in `Icon`. They are as large as the text around them, and brifl components set the size of the icons inside them. In React Server Components, import from `@phosphor-icons/react/ssr`.",
    tsx(icons),
    "The weights are `thin`, `light`, `regular`, `bold`, `fill` and `duotone`. Search all icons at https://phosphoricons.com.",
  ],
};

// The page about AI assistants is for people.
const guidePages = [...guides, ...foundations].filter(({ slug }) => slug !== "ai");

/** Without what only works on the website, such as "Select a color to copy it." */
const getSummary = ({ description }: PlainPage) => description.replace(/ Select an? [^.]*\.$/, "");

function getGuide(page: PlainPage) {
  const { slug, title } = page;
  const blocks = guideBlocks[slug];
  if (!blocks) throw new Error(`The page ${slug} needs a Markdown version in src/lib/docs.ts`);
  return `${[`# ${title}`, getSummary(page), ...blocks].join("\n\n")}\n`;
}

/** The rules of the skill, which are the same for assistants that only read the documentation. */
function getRules() {
  const rules = /^## Rules\n[^]*?(?=^## )/m.exec(skill)?.[0];
  if (!rules) throw new Error("The skill has no Rules section");
  return rules.trim();
}

function getIndex(linkTo: LinkTo) {
  const link = (page: PlainPage) => `- [${page.title}](${linkTo(page.slug, "")}): ${getSummary(page)}`;
  const getExports = ({ parts }: ComponentPage) =>
    parts.map((part) => `\`${typeof part === "string" ? part : part.name}\``).join(", ");
  return [
    "# brifl design system",
    `> ${getPage(home.slug).description}`,
    ...releaseNote,
    "Read a component's page before you use it. It has examples, props and what to do for accessibility.",
    getRules(),
    "## Guides",
    guidePages.map(link).join("\n"),
    "## Components",
    components.map((page) => `${link(page)} Exports ${getExports(page)}.`).join("\n"),
  ].join("\n\n");
}

const getPages = (linkTo: LinkTo) => [
  ...guidePages.map((page) => [`${page.slug}.md`, replaceLinks(getGuide(page), linkTo)] as const),
  ...components.map((page) => [`${page.slug}.md`, getMarkdown(page, linkTo)] as const),
];

/** For the website: an index, every page, and everything in one file. */
export function getSiteFiles(): Record<string, string> {
  const linkTo: LinkTo = (slug, hash) => `${siteUrl}/${slug}.md${hash}`;
  const pages = getPages(linkTo);
  const full = `- [Everything in one file](${siteUrl}/llms-full.txt)`;
  return {
    "llms.txt": `${getIndex(linkTo)}\n\n## Optional\n\n${full}\n`,
    "llms-full.txt": [`${getIndex(linkTo)}\n`, ...pages.map(([, text]) => text)].join("\n---\n\n"),
    ...Object.fromEntries(pages),
  };
}

/** For the npm package, so that assistants read the documentation of the installed version. */
export function getPackageFiles(): Record<string, string> {
  const linkTo: LinkTo = (slug, hash) => `./${slug}.md${hash}`;
  return { "README.md": `${getIndex(linkTo)}\n`, ...Object.fromEntries(getPages(linkTo)) };
}
