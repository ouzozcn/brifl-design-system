export interface Example {
  /** File name in `src/examples/<slug>/`, without the extension. */
  file: string;
  title: string;
  description?: string;
}

export interface ComponentPage {
  slug: string;
  title: string;
  description: string;
  examples: Example[];
  /** Exported names, in the order their props are listed. */
  exports: string[];
  /** The Base UI component underneath, which accepts more props. */
  baseUi?: string;
}

export interface PlainPage {
  slug: string;
  title: string;
  description: string;
}

export const foundations: PlainPage[] = [
  {
    slug: "",
    title: "Overview",
    description:
      "brifl is an open-source React component library. It is built with Tailwind CSS on Base UI, and works from the keyboard and with screen readers.",
  },
  {
    slug: "color",
    title: "Color",
    description: "The colors that keep brifl products consistent, and how readable text is on each of them.",
  },
  {
    slug: "typography",
    title: "Typography",
    description: "Headings, body text and small print. brifl uses the Readex Pro font family.",
  },
  {
    slug: "icons",
    title: "Icons",
    description: "Icons from IconPark, each one a React component. Select an icon to copy its import.",
  },
];

export const components: ComponentPage[] = [
  {
    slug: "avatar",
    title: "Avatar",
    description: "An avatar is the visual representation of a person.",
    exports: ["Avatar", "AvatarGroup"],
    examples: [
      { file: "variants", title: "Variants" },
      { file: "name", title: "With name" },
      { file: "status", title: "With status" },
      { file: "group", title: "Group", description: "Each name keeps its own color unless you set one." },
    ],
  },
  {
    slug: "badge",
    title: "Badge",
    description: "A badge shows a small count, such as unread messages or changed lines.",
    exports: ["Badge"],
    examples: [{ file: "variants", title: "Variants" }],
  },
  {
    slug: "button",
    title: "Button",
    description: "Buttons trigger an operation. There are three variants: primary, secondary and text.",
    exports: ["Button", "IconButton"],
    baseUi: "button",
    examples: [
      { file: "variants", title: "Variants" },
      { file: "small", title: "Small" },
      {
        file: "loading",
        title: "Loading",
        description: "A loading button ignores clicks, but keeps its width and the keyboard focus.",
      },
      { file: "link", title: "As a link" },
    ],
  },
  {
    slug: "card",
    title: "Card",
    description: "A card groups what belongs to one thing, such as a brief on the dashboard.",
    exports: [],
    examples: [
      { file: "actions", title: "With actions" },
      { file: "media", title: "With a colored strip" },
      { file: "link", title: "As a link", description: "The whole card is one link." },
    ],
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    description: "A checkbox lets people select one or more options from a list.",
    exports: [],
    baseUi: "checkbox",
    examples: [
      { file: "states", title: "States" },
      { file: "group", title: "Select all" },
    ],
  },
  {
    slug: "divider",
    title: "Divider",
    description: "A divider separates content with a thin line.",
    exports: ["Divider"],
    baseUi: "separator",
    examples: [{ file: "variants", title: "Variants" }],
  },
  {
    slug: "form",
    title: "Form",
    description: "A form collects fields. Each field connects a control with its label, help text and error.",
    exports: ["Field"],
    baseUi: "field",
    examples: [
      { file: "states", title: "States" },
      {
        file: "validation",
        title: "Validation",
        description: "Submit the empty form to see the errors.",
      },
      { file: "choices", title: "With checkboxes, radios and a toggle" },
    ],
  },
  {
    slug: "input",
    title: "Input",
    description: "An input lets people type text or numbers. Give each one a label, or use it inside a field.",
    exports: ["InputGroupAddon", "PasswordInput", "CharacterCount"],
    baseUi: "input",
    examples: [
      { file: "states", title: "States" },
      { file: "icon", title: "With an icon" },
      { file: "tabs", title: "With tabs" },
      { file: "button", title: "With a button" },
      { file: "password", title: "Password" },
      { file: "count", title: "With a character counter" },
    ],
  },
  {
    slug: "radio",
    title: "Radio",
    description: "Radio buttons let people select one option from a list.",
    exports: [],
    baseUi: "radio-group",
    examples: [{ file: "states", title: "States" }],
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    description: "A skeleton holds the place of content while it loads.",
    exports: ["Skeleton"],
    examples: [{ file: "variants", title: "Variants" }],
  },
  {
    slug: "spinner",
    title: "Spinner",
    description: "A spinner shows that something is loading.",
    exports: ["Spinner"],
    examples: [{ file: "variants", title: "Variants" }],
  },
  {
    slug: "tag",
    title: "Tag",
    description: "Tags label things, so that they are easy to group, recognize and find.",
    exports: ["Tag", "StatusTag"],
    examples: [
      { file: "variants", title: "Variants" },
      { file: "colors", title: "Colors" },
      { file: "status", title: "Status" },
      { file: "removable", title: "Removable" },
    ],
  },
  {
    slug: "toggle",
    title: "Toggle",
    description: "A toggle switches one setting on or off at once. It is exported as Switch.",
    exports: [],
    baseUi: "switch",
    examples: [{ file: "states", title: "States" }],
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    description: "A tooltip explains something in a few words when people hover over it or focus it.",
    exports: ["Tooltip"],
    baseUi: "tooltip",
    examples: [
      { file: "variants", title: "Variants" },
      { file: "sides", title: "Sides" },
    ],
  },
];

/** In Figma, but not in code yet. */
export const planned: string[] = [
  "Autocomplete",
  "Banner",
  "Breadcrumb",
  "Comment",
  "Date-Time Picker",
  "Drawer",
  "Dropdown Menu",
  "Empty",
  "Inline Edit",
  "Modal",
  "Page Header",
  "Pagination",
  "Progress",
  "Range",
  "Rating",
  "Select",
  "Table",
  "Tabs",
];

export const allPages: PlainPage[] = [...foundations, ...components];
