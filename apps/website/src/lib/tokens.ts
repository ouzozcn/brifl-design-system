import themeCss from "@brifl/react/theme.css?raw";

const values = new Map(
  [...themeCss.matchAll(/^\s*--([\w-]+):\s*(#[0-9a-f]{6}|rgb\([^)]*\));/gm)].map((match) => [match[1]!, match[2]!]),
);

/** A color from the library's theme, such as `primary` or `color-brifl-blue`. */
export function getColor(token: string) {
  const value = values.get(token);
  if (!value) throw new Error(`No color --${token} in the theme`);
  return value;
}

/** A shadow from the library's theme, such as `raised`. */
export function getShadow(name: string) {
  const value = new RegExp(`--shadow-${name}:\\s*([^;]+);`).exec(themeCss)?.[1];
  if (!value) throw new Error(`No shadow ${name} in the theme`);
  return value;
}

/** The variables of the theme, for the Theming page. */
export const themeGroups: { title: string; tokens: [name: string, use: string][] }[] = [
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
    description: "Darker shades for text. They were added to the 2019 palette.",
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
    description: "Pale backgrounds for tags. Each has a darker shade for the text on it.",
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
