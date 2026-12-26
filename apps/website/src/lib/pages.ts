export interface PlainPage {
  slug: string;
  title: string;
  description: string;
}

export interface Example {
  /** File name in `src/examples/<slug>/`, without the extension. */
  file: string;
  title: string;
  description?: string;
}

/** An exported component. Give a description only when its source has no comment. */
export type Part = string | { name: string; description: string };

/**
 * A component's page. Its folder `src/examples/<slug>/` also needs two files that are not listed here:
 * `demo.tsx`, the first example, and `usage.tsx`, the import with the smallest use of every main part.
 */
export interface ComponentPage extends PlainPage {
  /** What to know to use it well, one short sentence each. Names go between backticks. */
  guidelines: string[];
  keyboard?: [key: string, action: string][];
  examples: Example[];
  /** Exported components, in the order of the API reference. */
  parts: Part[];
  /** Default values that the prop tables cannot read from the source. */
  defaults?: Record<string, string>;
  /** The Base UI component underneath. */
  baseUi?: string;
  /** Where props that are not in the tables go. By default the Base UI component, or the HTML element without one. */
  otherProps?: "element" | "none";
}

export const home: PlainPage = {
  slug: "",
  title: "brifl design system",
  description:
    "Accessible React components and icons from the brifl design system, built on Base UI and styled with Tailwind CSS.",
};

export const guides: PlainPage[] = [
  {
    slug: "installation",
    title: "Installation",
    description: "Add brifl to a React app, with or without Tailwind CSS.",
  },
  {
    slug: "theming",
    title: "Theming",
    description: "Change colors for a whole app, or for one part of it, with CSS variables.",
  },
];

export const foundations: PlainPage[] = [
  {
    slug: "color",
    title: "Color",
    description: "The brifl palette, and how readable text is on each color. Select a color to copy it.",
  },
  {
    slug: "typography",
    title: "Typography",
    description: "Headings, body text and small print, set in Readex Pro.",
  },
  {
    slug: "icons",
    title: "Icons",
    description: "490 icons from IconPark, each one a React component. Select an icon to copy its import.",
  },
];

export const gallery: PlainPage = {
  slug: "components",
  title: "Components",
  description: "Every component in the library, with live examples, code and props.",
};

export const components: ComponentPage[] = [
  {
    slug: "avatar",
    title: "Avatar",
    description: "Shows a person as a photo, their initials or a placeholder.",
    guidelines: [
      "Without a photo, the avatar shows initials from `name` and picks a color that stays the same for that name.",
      "When the name is written next to the avatar, add `aria-hidden` so screen readers do not read it twice.",
    ],
    parts: [{ name: "Avatar", description: "One person." }, "AvatarGroup"],
    examples: [
      { file: "variants", title: "Sizes and content", description: "A placeholder, initials or a photo, in three sizes." },
      { file: "name", title: "With name" },
      { file: "status", title: "With status" },
      { file: "group", title: "Group", description: "People over the `max` are counted at the end." },
    ],
  },
  {
    slug: "badge",
    title: "Badge",
    description: "Shows a small count, such as unread messages or changed lines.",
    guidelines: [
      "Put it next to text that says what is counted. A number alone means little to a screen reader.",
      "Counts above `max` are shortened, such as 999+.",
    ],
    parts: ["Badge"],
    examples: [{ file: "variants", title: "Variants" }],
  },
  {
    slug: "button",
    title: "Button",
    description: "Triggers an action, such as saving a brief or opening a menu.",
    guidelines: [
      "Use one `primary` button per area, for the main action.",
      "`IconButton` has no visible text, so it always needs an `aria-label`.",
      "A `loading` button ignores clicks but keeps its width and the keyboard focus.",
    ],
    keyboard: [["Enter", "Activates the button."], ["Space", "Activates the button."]],
    parts: [
      { name: "Button", description: "A button with a text label." },
      { name: "IconButton", description: "A square button with only an icon." },
    ],
    defaults: { variant: '"primary"', size: '"md"', loading: "false" },
    baseUi: "button",
    otherProps: "element",
    examples: [
      { file: "variants", title: "Variants" },
      {
        file: "risky",
        title: "Risky steps",
        description: "`warning` and `destructive` confirm a risky step, usually in a [Modal](/modal).",
      },
      { file: "sizes", title: "Sizes" },
      { file: "icon", title: "With icon" },
      { file: "icon-only", title: "Icon only" },
      { file: "loading", title: "Loading", description: "Select the button to see it load for two seconds." },
      { file: "disabled", title: "Disabled" },
      { file: "link", title: "As a link", description: "Use `render` to give a link the look of a button." },
    ],
  },
  {
    slug: "card",
    title: "Card",
    description: "Groups what belongs to one thing, such as a brief and its actions.",
    guidelines: [
      "Set the heading level with `render` on `CardTitle`, so it fits the page around it.",
      "When the whole card is a link, do not put buttons or other links inside it.",
    ],
    parts: [
      { name: "Card", description: "The box. `render` turns it into another element, such as a link." },
      "CardMedia",
      { name: "CardContent", description: "The area with the title and description." },
      { name: "CardTitle", description: "An `<h3>`. `render` changes the heading level." },
      { name: "CardDescription", description: "Quiet text under the title." },
      { name: "CardFooter", description: "A row for actions." },
    ],
    examples: [
      { file: "media", title: "With a colored strip" },
      { file: "link", title: "As a link", description: "The whole card is one link, and it lifts on hover." },
    ],
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    description: "Lets people select one or more options from a list.",
    guidelines: [
      "Give every checkbox a label. Wrapping it in `FieldLabel` also makes the text clickable.",
      "For a setting that applies at once, use a [Toggle](/toggle).",
    ],
    keyboard: [["Space", "Checks or clears the checkbox."]],
    parts: [{ name: "Checkbox", description: "One option." }, "CheckboxGroup"],
    baseUi: "checkbox",
    examples: [
      { file: "states", title: "States" },
      { file: "group", title: "Select all", description: "A checkbox with `parent` checks and clears the others." },
    ],
  },
  {
    slug: "divider",
    title: "Divider",
    description: "Separates content with a thin line.",
    guidelines: ["A vertical divider takes the height of its container, so give that container a height."],
    parts: [{ name: "Divider", description: "The line, with an optional label in the middle." }],
    baseUi: "separator",
    examples: [{ file: "orientation", title: "Orientation" }],
  },
  {
    slug: "drawer",
    title: "Drawer",
    description: "A side panel over the page, for tasks that need more room than a modal.",
    guidelines: [
      "Always add a `DrawerTitle`. Screen readers read it when the drawer opens.",
      "Give it a button that closes it. Not everyone finds the swipe or the Esc key.",
      "Change its size with a class on `DrawerContent`, such as `w-120`.",
    ],
    keyboard: [
      ["Esc", "Closes the drawer."],
      ["Tab", "Moves through the drawer. Focus stays inside it."],
    ],
    parts: [
      "Drawer",
      "DrawerTrigger",
      "DrawerContent",
      { name: "DrawerHeader", description: "The area at the top that holds the title." },
      "DrawerTitle",
      "DrawerBody",
      "DrawerDescription",
      { name: "DrawerFooter", description: "Holds the buttons." },
      "DrawerClose",
    ],
    baseUi: "drawer",
    examples: [{ file: "sides", title: "Sides", description: "It opens from the right unless you set `side`." }],
  },
  {
    slug: "dropdown-menu",
    title: "Dropdown Menu",
    description: "A list of actions that opens from a button.",
    guidelines: [
      "Use it for actions. To pick a value for a form, use a [Select](/select).",
      "Pass any button through `render` on `DropdownMenuTrigger`. An `IconButton` needs an `aria-label`.",
      "Put actions that remove something last, with the `destructive` variant.",
    ],
    keyboard: [
      ["Enter", "Opens the menu, or runs the action."],
      ["↓ ↑", "Moves through the menu."],
      ["→ ←", "Opens and closes a submenu."],
      ["Esc", "Closes the menu."],
    ],
    parts: [
      "DropdownMenu",
      { name: "DropdownMenuTrigger", description: "The button that opens the menu." },
      { name: "DropdownMenuContent", description: "The panel that holds the items." },
      "DropdownMenuItem",
      "DropdownMenuLinkItem",
      "DropdownMenuCheckboxItem",
      "DropdownMenuRadioGroup",
      { name: "DropdownMenuRadioItem", description: "One option of a radio group." },
      { name: "DropdownMenuGroup", description: "Holds items that belong together." },
      "DropdownMenuGroupLabel",
      { name: "DropdownMenuSeparator", description: "A line between items." },
      "DropdownMenuSub",
      { name: "DropdownMenuSubTrigger", description: "The item that opens a submenu." },
      { name: "DropdownMenuSubContent", description: "The panel of a submenu." },
    ],
    baseUi: "menu",
    examples: [
      { file: "variants", title: "Variants" },
      { file: "radio", title: "With one choice", description: "The button shows the chosen option." },
      { file: "checkboxes", title: "With checkboxes", description: "The menu stays open while you choose." },
      { file: "submenu", title: "Submenu and links" },
    ],
  },
  {
    slug: "form",
    title: "Form",
    description: "Connects each control with its label, help text and error.",
    guidelines: [
      "`Field` links the label, help text and error to the control, so screen readers read them together.",
      "Errors show when the form is submitted. `match` picks the message for each kind of error.",
      "Pass errors from a server to `Form` through `errors`, by field name.",
    ],
    parts: [
      "Form",
      "Field",
      "FieldLabel",
      { name: "FieldDescription", description: "Help text for the control." },
      "FieldError",
      "FieldItem",
      "Fieldset",
      { name: "FieldsetLegend", description: "The title of a fieldset." },
    ],
    baseUi: "field",
    examples: [
      { file: "states", title: "States" },
      { file: "validation", title: "Validation", description: "Submit the empty form to see the errors." },
      { file: "choices", title: "With checkboxes, radios and a toggle" },
    ],
  },
  {
    slug: "input",
    title: "Input",
    description: "Lets people type text, on its own or joined with icons, text and buttons.",
    guidelines: [
      "Give each input a label with [Field](/form), or an `aria-label`. A placeholder is not a label.",
      "Set `maxLength` on the input as well when you show a `CharacterCount`.",
    ],
    parts: [
      { name: "Input", description: "A text field on its own." },
      { name: "Textarea", description: "A text field with several lines." },
      { name: "PasswordInput", description: "A password field with a button that shows the password." },
      "CharacterCount",
      "InputGroup",
      { name: "InputGroupInput", description: "The input inside a group." },
      { name: "InputGroupAddon", description: "An icon, text or counter inside a group." },
      "InputGroupSelectTrigger",
      "InputGroupButton",
      { name: "InputGroupIconButton", description: "An icon button that fills one end of the group." },
    ],
    baseUi: "input",
    examples: [
      { file: "states", title: "States" },
      { file: "icon", title: "With icon" },
      { file: "addons", title: "With text on the sides" },
      { file: "select", title: "With select" },
      { file: "button", title: "With button" },
      { file: "password", title: "Password" },
      { file: "textarea", title: "Textarea" },
      { file: "count", title: "Character count" },
    ],
  },
  {
    slug: "modal",
    title: "Modal",
    description: "Asks for attention before anything else on the page can be used.",
    guidelines: [
      "Always add a `ModalTitle`. Screen readers read it when the modal opens.",
      'Set `role="alertdialog"` on `ModalContent` for warnings, so screen readers announce them as such.',
      "Set `disablePointerDismissal` when a click outside could lose what people typed.",
    ],
    keyboard: [
      ["Esc", "Closes the modal."],
      ["Tab", "Moves through the modal. Focus stays inside it."],
    ],
    parts: [
      "Modal",
      "ModalTrigger",
      "ModalContent",
      { name: "ModalHeader", description: "The area at the top that holds the title." },
      "ModalTitle",
      "ModalMedia",
      "ModalBody",
      "ModalDescription",
      { name: "ModalFooter", description: "Holds the buttons." },
      "ModalClose",
    ],
    baseUi: "dialog",
    examples: [
      { file: "warning", title: "Warning" },
      { file: "danger", title: "Danger" },
      { file: "form", title: "With form" },
      { file: "media", title: "With picture" },
    ],
  },
  {
    slug: "radio",
    title: "Radio",
    description: "Lets people select one option from a list.",
    guidelines: [
      "Name the group with an `aria-label` or a `FieldsetLegend`, and give every option a label.",
      "When people can pick more than one option, use a [Checkbox](/checkbox).",
    ],
    keyboard: [
      ["Tab", "Moves to the selected option."],
      ["Arrow keys", "Select the next or previous option."],
    ],
    parts: [
      { name: "RadioGroup", description: "Holds the selected value." },
      { name: "Radio", description: "One option." },
    ],
    baseUi: "radio",
    examples: [
      { file: "description", title: "With help text" },
      { file: "disabled", title: "Disabled option" },
    ],
  },
  {
    slug: "select",
    title: "Select",
    description: "Lets people choose one or more options from a list.",
    guidelines: [
      "Give it a label with [Field](/form), or an `aria-label` on `SelectTrigger`.",
      "Pass `items` when values and labels differ, so the closed select shows the label.",
      "Use `searchable` for long lists. For two or three options, a [Radio](/radio) group is quicker.",
    ],
    keyboard: [
      ["Enter", "Opens the list, or chooses the option."],
      ["↓ ↑", "Moves through the options."],
      ["A–Z", "Jumps to the option that starts with what you type."],
      ["Esc", "Closes the list."],
    ],
    parts: [
      "Select",
      "SelectTrigger",
      "SelectContent",
      { name: "SelectItem", description: "One option." },
      { name: "SelectGroup", description: "Holds options that belong together." },
      { name: "SelectGroupLabel", description: "Names a group." },
      { name: "SelectSeparator", description: "A line between options." },
    ],
    baseUi: "select",
    examples: [
      { file: "variants", title: "Variants", description: "`secondary` has no outline until it is used." },
      { file: "multiple", title: "Multiple", description: "Each choice becomes a tag that can be removed." },
      { file: "checkboxes", title: "With checkboxes" },
      { file: "radio", title: "With radio buttons" },
      { file: "search", title: "With search" },
      { file: "groups", title: "Groups" },
      { file: "field", title: "In a form" },
    ],
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    description: "Holds the place of content while it loads.",
    guidelines: [
      "Match the size and shape of the real content, so the page does not jump.",
      "Screen readers skip it. Put `aria-busy` on the area that is loading.",
    ],
    parts: ["Skeleton"],
    examples: [{ file: "card", title: "Card" }],
  },
  {
    slug: "spinner",
    title: "Spinner",
    description: "Shows that something is loading.",
    guidelines: [
      "Set `label` to say what is loading. Screen readers read it, and it is not visible.",
      "Inside a button, use the `loading` prop of [Button](/button).",
    ],
    parts: ["Spinner"],
    examples: [
      { file: "sizes", title: "Sizes" },
      { file: "color", title: "Color", description: "The spinner takes the text color." },
    ],
  },
  {
    slug: "tabs",
    title: "Tabs",
    description: "Organizes content within one page.",
    guidelines: [
      "Name the list with an `aria-label` on `TabsList`.",
      "Use links instead when each view has its own address.",
      "The list scrolls sideways when the tabs do not fit.",
    ],
    keyboard: [
      ["→ ←", "Moves between tabs. In vertical tabs, use ↓ and ↑."],
      ["Enter", "Shows the tab."],
      ["Tab", "Moves into the content."],
    ],
    parts: [
      "Tabs",
      "TabsList",
      { name: "Tab", description: "Shows the panel with the same `value`." },
      { name: "TabPanel", description: "The content of one tab." },
    ],
    baseUi: "tabs",
    examples: [
      { file: "icons", title: "With icons", description: "The last tab is disabled." },
      { file: "vertical", title: "Vertical" },
    ],
  },
  {
    slug: "tag",
    title: "Tag",
    description: "Labels things so they are easy to group, recognize and find.",
    guidelines: [
      "Use `StatusTag` for the state of something. Its icon means the color is not the only sign.",
      "When the label is not plain text, set `removeLabel` to name the remove button.",
    ],
    parts: [{ name: "Tag", description: "A label, which can be a link or have a remove button." }, "StatusTag"],
    examples: [
      { file: "colors", title: "Colors" },
      { file: "status", title: "Status" },
      { file: "removable", title: "Removable" },
      { file: "link", title: "As a link" },
    ],
  },
  {
    slug: "toggle",
    title: "Toggle",
    description: "Switches one setting on or off. It is exported as `Switch`.",
    guidelines: [
      "Use it for settings that apply at once. In a form with a submit button, use a [Checkbox](/checkbox).",
      "Give it a label that stays the same when it is on and off.",
    ],
    keyboard: [["Space", "Turns it on or off."], ["Enter", "Turns it on or off."]],
    parts: [{ name: "Switch", description: "The toggle." }],
    baseUi: "switch",
    examples: [
      { file: "controlled", title: "Controlled" },
      { file: "disabled", title: "Disabled" },
    ],
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    description: "Explains something in a few words on hover or keyboard focus.",
    guidelines: [
      "Tooltips do not open on touch screens, so never put needed information in one.",
      "Screen readers do not read the tooltip. An `IconButton` still needs its own `aria-label`.",
      "Wrap the app in one `TooltipProvider`, so moving between tooltips has no delay.",
    ],
    keyboard: [["Tab", "Opens the tooltip when its button gets focus."], ["Esc", "Closes the tooltip."]],
    parts: [
      { name: "Tooltip", description: "Wraps the element that opens it." },
      { name: "TooltipProvider", description: "Shares the opening delay between tooltips." },
    ],
    baseUi: "tooltip",
    otherProps: "none",
    examples: [
      { file: "variants", title: "Variants" },
      { file: "icon-button", title: "On an icon button" },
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
  "Empty",
  "Inline Edit",
  "Page Header",
  "Pagination",
  "Progress",
  "Range",
  "Rating",
  "Table",
];

/** The sidebar, and the order of the previous and next links. */
export const sections: { title: string; pages: PlainPage[] }[] = [
  { title: "Get started", pages: guides },
  { title: "Foundations", pages: foundations },
  { title: "Components", pages: components },
];

export const allPages: PlainPage[] = [home, gallery, ...sections.flatMap(({ pages }) => pages)];

export function getPage(slug: string) {
  const page = allPages.find((other) => other.slug === slug);
  if (!page) throw new Error(`No page ${slug}`);
  return page;
}

/** The id of a heading, for links to it. */
export function getId(title: string) {
  return title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-");
}
