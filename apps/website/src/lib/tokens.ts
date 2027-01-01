import themeCss from "@brifl/react/theme.css?raw";

const darkCss = /^\.dark \{[^}]*\}/m.exec(themeCss)?.[0];
if (!darkCss) throw new Error("The theme has no dark colors");

const getValues = (css: string) =>
  [...css.matchAll(/^\s*--([\w-]+):\s*(#[0-9a-f]{6}|rgb\([^)]*\));/gm)].map((match) => [match[1]!, match[2]!] as const);

const light = new Map(getValues(themeCss.replace(darkCss, "")));
const themes = { light, dark: new Map([...light, ...getValues(darkCss)]) };

/** A color from the library's theme, such as `primary` or `color-brifl-blue`. */
export function getColor(token: string, theme: keyof typeof themes = "light") {
  const value = themes[theme].get(token);
  if (!value) throw new Error(`No color --${token} in the theme`);
  return value;
}

/** A shadow from the library's light theme, such as `raised`, without its variables. */
export function getShadow(name: string) {
  const value = new RegExp(`--shadow-${name}:\\s*([^;]+);`).exec(themeCss)?.[1];
  if (!value) throw new Error(`No shadow ${name} in the theme`);
  return value.replace(/rgb\(var\(--shade\) \/ calc\((\d+%) \* var\(--shade-strength\)\)\)/g, "rgb(27 33 48 / $1)");
}

/** The variables of the theme, for the Theming page. */
export const themeGroups: { title: string; tokens: [name: string, use: string][] }[] = [
  {
    title: "Surfaces and text",
    tokens: [
      ["background", "The page and the inside of fields"],
      ["foreground", "Text, and the background of tooltips"],
      ["card", "Cards"],
      ["popover", "Menus, dialogs and light tooltips"],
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
      ["accent-foreground", "Blue text and icons, the open tab, and progress bars"],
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
      ["overlay", "What a dialog puts over the page"],
    ],
  },
  {
    title: "Status",
    tokens: [
      ...["success", "destructive", "warning", "info"].flatMap((name): [string, string][] => [
        [name, "Outlines and dots"],
        [`${name}-subtle`, "Backgrounds"],
        [`${name}-strong`, "Text, icons and bars"],
      ]),
      ["destructive-fill", "Delete buttons and important badges, behind white text"],
    ],
  },
];

/** The palette, for the Color page. */
export const palette: { title: string; description: string; colors: [token: string, name: string][] }[] = [
  {
    title: "Primary colors",
    description: "The brand blue and the colors around it.",
    colors: [
      ["color-brifl-blue", "Cerulean Blue"],
      ["color-brifl-sky", "Dodger Blue"],
      ["color-brifl-green", "Medium Sea Green"],
      ["color-brifl-red", "Radical Red"],
      ["color-brifl-orange", "Orange"],
      ["color-brifl-purple", "Purple"],
      ["color-brifl-pink", "Pink"],
      ["color-brifl-yellow", "Yellow"],
    ],
  },
  {
    title: "Readable shades",
    description: "Shades for text. They were added to the 2019 palette, and are lighter in the dark theme.",
    colors: [
      ["info-strong", "Info text"],
      ["success-strong", "Success text"],
      ["destructive-strong", "Error text"],
      ["warning-strong", "Warning text"],
      ["foreground", "Text"],
      ["muted-foreground", "Quiet text"],
      ["placeholder", "Placeholder"],
    ],
  },
  {
    title: "Tints",
    description: "Quiet backgrounds for tags, each with a shade for the text on it. The dark theme has its own.",
    colors: ["orange", "purple", "pink", "yellow", "sky", "green", "red"].flatMap((name): [string, string][] => {
      const label = name[0]!.toUpperCase() + name.slice(1);
      return [
        [`color-brifl-${name}-subtle`, `${label} tint`],
        [`color-brifl-${name}-strong`, `${label} text`],
      ];
    }),
  },
  {
    title: "Secondary colors",
    description: "For avatars, card strips and charts.",
    colors: Array.from({ length: 12 }, (_, index) => [`color-brifl-secondary-${index + 1}`, `Secondary ${index + 1}`]),
  },
];

/** The text styles, for the Typography page. */
export const textStyles = [
  { name: "Heading One", className: "text-heading-1", weight: 600, size: 48, line: 56 },
  { name: "Heading Two", className: "text-heading-2", weight: 500, size: 40, line: 48 },
  { name: "Heading Three", className: "text-heading-3", weight: 500, size: 32, line: 40 },
  { name: "Heading Four", className: "text-heading-4", weight: 500, size: 24, line: 32 },
  { name: "Large text", className: "text-xl", weight: 400, size: 20, line: 28 },
  { name: "Body text", className: "text-base", weight: 400, size: 16, line: 24 },
  { name: "Data text", className: "text-sm", weight: 400, size: 14, line: 20 },
  { name: "Small text", className: "text-xs", weight: 400, size: 12, line: 16 },
];
