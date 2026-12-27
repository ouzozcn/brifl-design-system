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

/** What the Accessibility tab of an example shows next to its measurements. */
export interface Accessibility {
  keyboard: [key: string, action: string][];
  yourPart: string[];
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
  /**
   * What the developer has to do to keep it accessible, one or two short sentences each.
   * Adds the Accessibility tab to the examples, which also measures their buttons and links.
   */
  yourPart?: string[];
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
    description: "Over 1,500 icons from Phosphor, in six weights. Select an icon to copy its import.",
  },
];

export const gallery: PlainPage = {
  slug: "components",
  title: "Components",
  description: "Every component in the library, with live examples, code and props.",
};

export const components: ComponentPage[] = [
  {
    slug: "autocomplete",
    title: "Autocomplete",
    description: "A text field that suggests answers while people type.",
    guidelines: [
      "People can also type something that is not in the list. When they have to choose from it, use a [Select](/select) with `searchable`.",
      "Give it a label with [Field](/form), or an `aria-label` on `AutocompleteInput`.",
    ],
    keyboard: [
      ["↓ ↑", "Moves through the suggestions."],
      ["Enter", "Fills in the suggestion."],
      ["Esc", "Closes the list."],
    ],
    parts: [
      "Autocomplete",
      { name: "AutocompleteInput", description: "The text field." },
      "AutocompleteContent",
      { name: "AutocompleteItem", description: "One suggestion." },
      { name: "AutocompleteGroup", description: "Holds suggestions that belong together." },
      { name: "AutocompleteGroupLabel", description: "Names a group." },
    ],
    baseUi: "autocomplete",
    examples: [
      { file: "groups", title: "Groups", description: "`openOnInputClick` shows all suggestions before people type." },
    ],
  },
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
    slug: "banner",
    title: "Banner",
    description: "Shows a message about the page or the app, right where people work.",
    guidelines: [
      "Keep it to one sentence. Add a `title` only when people need more detail.",
      "Screen readers announce errors at once, and other messages when they are done speaking.",
      "`onClose` adds the close button. Your code removes the banner.",
    ],
    parts: ["Banner"],
    examples: [
      { file: "status", title: "Status" },
      { file: "title", title: "With title" },
      { file: "actions", title: "With actions" },
    ],
  },
  {
    slug: "breadcrumb",
    title: "Breadcrumb",
    description: "Shows where a page is, with links to the pages above it.",
    guidelines: [
      "Leave it out when there are only one or two levels.",
      "For links from a router, pass its component through `render` on `BreadcrumbLink`.",
    ],
    parts: [
      "Breadcrumb",
      { name: "BreadcrumbItem", description: "One step." },
      { name: "BreadcrumbLink", description: "The link to a page above." },
      "BreadcrumbPage",
      "BreadcrumbMenuTrigger",
    ],
    examples: [
      { file: "icons", title: "With icons" },
      { file: "menu", title: "With menu", description: "Put pages that do not fit in a [Dropdown Menu](/dropdown-menu)." },
    ],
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
    keyboard: [
      ["Tab", "Moves to the button. A disabled button is skipped."],
      ["Enter", "Activates the button."],
      ["Space", "Activates the button."],
    ],
    yourPart: [
      "Name the action in the label, such as “Save brief” instead of “OK”.",
      "Give every `IconButton` an `aria-label`.",
      "When `render` makes it a link, add `role=\"link\"`. Screen readers call it a button otherwise.",
      "Say near a disabled button why it is disabled, because the `Tab` key skips it.",
      "Check the contrast again when you change the theme colors.",
    ],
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
    slug: "comment",
    title: "Comment",
    description: "Feedback from one person, with likes and replies.",
    guidelines: [
      "Links in `CommentText` get the brifl look, so a mention is a normal link.",
      "The component does not store anything. Save likes and replies in your own code.",
    ],
    parts: [
      "Comment",
      { name: "CommentText", description: "What the person wrote." },
      { name: "CommentActions", description: "Holds the buttons under the text." },
      { name: "CommentLikeButton", description: "Likes the comment, or takes the like back." },
      { name: "CommentReplyButton", description: "Shows how many replies there are. Open the form with it." },
      "CommentReplyForm",
      "CommentReplies",
    ],
    otherProps: "element",
    examples: [
      { file: "reply", title: "With replies", description: "Write a reply to see it under the comment." },
    ],
  },
  {
    slug: "date-picker",
    title: "Date Picker",
    description: "Lets people choose a day, or a start and an end, from a calendar.",
    guidelines: [
      "Give it a label with [Field](/form), or an `aria-label`.",
      "For a birthday, a text field is quicker than going back through many years.",
      "In a form, the value is sent as `2027-01-31`. A range is sent as `2027-01-04/2027-01-31`.",
    ],
    keyboard: [
      ["Arrow keys", "Move between days."],
      ["Page Up, Page Down", "Goes to the previous or next month."],
      ["Enter", "Chooses the day."],
      ["Esc", "Closes the calendar."],
    ],
    parts: [
      "DatePicker",
      "DateRangePicker",
      {
        name: "Calendar",
        description:
          'The calendar on its own, with the same props as the pickers for its days. Add `mode="range"` for a start and an end.',
      },
    ],
    otherProps: "none",
    examples: [
      { file: "range", title: "Start and end" },
      { file: "limits", title: "Limits", description: "`min`, `max` and `isDateDisabled` block days." },
      { file: "language", title: "Language", description: "`locale` translates months and days." },
      { file: "inline", title: "Without a field" },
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
    slug: "empty",
    title: "Empty",
    description: "Fills a place that has nothing to show, and says why.",
    guidelines: [
      "Say what is missing and, when people can do something about it, add an `action`.",
    ],
    parts: ["Empty"],
    examples: [
      { file: "variants", title: "Variants" },
      { file: "action", title: "With action" },
      { file: "icon", title: "With another icon" },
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
      "ChoiceField",
    ],
    baseUi: "field",
    examples: [
      { file: "states", title: "States" },
      { file: "validation", title: "Validation", description: "Submit the empty form to see the errors." },
      { file: "choices", title: "With checkboxes, radios and a toggle" },
      { file: "boxed", title: "Boxed choices" },
      { file: "tags", title: "Tags" },
    ],
  },
  {
    slug: "inline-edit",
    title: "Inline Edit",
    description: "Text that turns into a field when people click it.",
    guidelines: [
      "Always set `aria-label`. It says what the text is about.",
      "`onValueChange` runs when people save, not while they type.",
    ],
    keyboard: [
      ["Enter", "Starts editing, then saves."],
      ["Esc", "Cancels."],
    ],
    parts: ["InlineEdit"],
    otherProps: "none",
    examples: [
      { file: "buttons", title: "Without buttons", description: "The text is saved as soon as people leave the field." },
      { file: "disabled", title: "Disabled" },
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
      "NumberInput",
      "CodeInput",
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
      { file: "number", title: "Numbers" },
      { file: "phone", title: "Phone number" },
      { file: "between", title: "Between two values" },
      { file: "code", title: "Code", description: "`highlight` colors the code. Without it, the code is white." },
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
    slug: "page-header",
    title: "Page Header",
    description: "The top of a page, with its title and main actions.",
    guidelines: [
      "Use it once per page. `PageHeaderTitle` is the `h1`.",
      "Keep one primary button, and put the rest in a menu.",
    ],
    parts: [
      "PageHeader",
      { name: "PageHeaderTitle", description: "The name of the page." },
      "PageHeaderActions",
    ],
    examples: [{ file: "title", title: "Without actions" }],
  },
  {
    slug: "pagination",
    title: "Pagination",
    description: "Moves through a long list, one page at a time.",
    guidelines: [
      "Pass `getHref` when each page has its own address, so that people can open it in a new tab.",
      "A [Table](/table) has its own `DataTablePagination`.",
    ],
    parts: [
      "Pagination",
      "PaginationPageSize",
      "PaginationJumper",
    ],
    examples: [
      { file: "many", title: "Many pages" },
      { file: "size", title: "With rows per page" },
      { file: "jumper", title: "With a page field" },
      { file: "links", title: "With links" },
    ],
  },
  {
    slug: "popover",
    title: "Popover",
    description: "A small panel next to a button.",
    guidelines: [
      "Name it with a `PopoverTitle`, or an `aria-label` on `PopoverContent`.",
      "For a list of actions, use a [Dropdown Menu](/dropdown-menu). For a short hint, use a [Tooltip](/tooltip).",
    ],
    keyboard: [
      ["Enter", "Opens the panel."],
      ["Esc", "Closes it and goes back to the button."],
    ],
    parts: [
      "Popover",
      "PopoverTrigger",
      "PopoverContent",
      { name: "PopoverTitle", description: "The title. Screen readers read it when the panel opens." },
      { name: "PopoverDescription", description: "The text under the title." },
      "PopoverClose",
    ],
    baseUi: "popover",
    examples: [
      { file: "sides", title: "Sides" },
    ],
  },
  {
    slug: "progress",
    title: "Progress",
    description: "Shows how far along something is.",
    guidelines: [
      "Always set `aria-label`, or `aria-labelledby`.",
      "When you cannot tell how long it takes, pass `null` as the value. For a short wait, use a [Spinner](/spinner).",
    ],
    parts: [
      "Progress",
      "ProgressCircle",
    ],
    baseUi: "progress",
    examples: [
      { file: "status", title: "Status" },
      { file: "unknown", title: "Unknown length" },
      { file: "circle", title: "Circle" },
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
    slug: "range",
    title: "Range",
    description: "Lets people pick a number, or two, by moving a handle.",
    guidelines: [
      "Use it when a rough value is enough. For an exact one, use a [NumberInput](/input).",
      "Show the value next to it when people need to know it.",
    ],
    keyboard: [
      ["→ ←", "Changes the value by one step."],
      ["Page Up, Page Down", "Changes it by a larger step."],
      ["Home, End", "Goes to the lowest or highest value."],
    ],
    parts: ["Range"],
    baseUi: "slider",
    examples: [
      { file: "two", title: "Two handles", description: "`thumbLabels` names each handle." },
      { file: "disabled", title: "Disabled" },
    ],
  },
  {
    slug: "rating",
    title: "Rating",
    description: "Lets people say how much they like something.",
    guidelines: [
      "Ask the question in `aria-label`, or in a [Field](/form) label.",
      "Use `readOnly` to show a rating that people cannot change.",
    ],
    keyboard: [
      ["Arrow keys", "Choose a lower or higher rating."],
    ],
    parts: [
      "Rating",
      "EmojiRating",
    ],
    baseUi: "radio",
    examples: [
      { file: "emoji", title: "Emoji" },
      { file: "states", title: "Read only and disabled" },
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
    slug: "table",
    title: "Table",
    description: "Shows rows of data that people can sort, search, filter and select.",
    guidelines: [
      "`useDataTable` takes the same options as [TanStack Table](https://tanstack.com/table), and returns its table with every method.",
      "Create the columns outside the component, so that they stay the same between renders.",
      "For a few rows that never change, use the plain `Table`.",
    ],
    keyboard: [
      ["Enter", "Sorts by the column in focus."],
      ["↓ ↑", "On a handle in the column settings, moves the column."],
    ],
    parts: [
      "DataTable",
      "DataTableSearch",
      { name: "DataTablePagination", description: "Moves through the pages of the table." },
      "ColumnList",
      "Table",
      { name: "TableHeader", description: "The gray row at the top." },
      { name: "TableBody", description: "Holds the rows." },
      { name: "TableRow", description: "One row." },
      "TableHead",
      { name: "TableCell", description: "One value." },
    ],
    otherProps: "element",
    examples: [
      { file: "full", title: "With search, filter and column settings" },
      { file: "plain", title: "Plain table" },
      { file: "columns", title: "Column settings on their own", description: "`lockable` lets people keep a column in its place." },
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
    slug: "time-picker",
    title: "Time Picker",
    description: "Lets people choose an hour and a minute.",
    guidelines: [
      "Give it a label with [Field](/form), or an `aria-label`.",
      "The value is always in 24 hours, such as `15:40`, also when people see AM and PM.",
    ],
    keyboard: [
      ["↓ ↑", "Changes the hour or minute."],
      ["Tab", "Goes to the next column."],
      ["Esc", "Closes the list."],
    ],
    parts: ["TimePicker"],
    otherProps: "none",
    examples: [
      { file: "hours", title: "24 hours" },
      { file: "steps", title: "Fewer minutes" },
      { file: "date", title: "With a date" },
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
      "Screen readers read the tooltip after the name of the button. An `IconButton` still needs its own `aria-label`.",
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
