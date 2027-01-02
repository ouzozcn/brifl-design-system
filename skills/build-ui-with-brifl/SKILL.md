---
name: build-ui-with-brifl
description: Build or change React interfaces with brifl UI (@brifl/react). Use when a project depends on @brifl/react or imports from it, or when someone asks for brifl UI (or just brifl) components, its theme, or a screen in its look.
---

# Build interfaces with brifl UI

`@brifl/react` is a React component library on top of Base UI and Tailwind CSS. It is not shadcn/ui, although its color names match, so component names and props differ from what you may expect.

## Find the documentation

1. If the package is installed, read `node_modules/@brifl/react/dist/docs/README.md`. It lists every page, and matches the installed version. In a monorepo, look in the `node_modules` of the app that uses it.
2. Otherwise fetch https://briflui.dev/llms.txt.

Before you use a component, read its page. It has working examples, every prop that brifl UI adds, and what you have to do for accessibility. Do not guess props.

If `npm install @brifl/react` fails, say so, and do not install a package with a similar name.

## Rules

Setup

- brifl UI needs React 19. Install `@brifl/react` and `@phosphor-icons/react`.
- With Tailwind CSS 4, import `@brifl/react/theme.css` after `tailwindcss` in the main stylesheet. Without Tailwind, import `@brifl/react/styles.css` once where the app starts. Never use both.
- Without Tailwind, utility classes such as `max-w-sm` in `className` and in the examples do nothing. Write your own CSS for layout.
- Wrap the app in one `TooltipProvider`. If it shows toasts, put one `<Toaster />` inside it.
- brifl UI does not style the page itself. Put `bg-background font-brifl text-foreground` on the body or the outermost element, and the content of the page in a `<main>`. Without Tailwind, use `var(--background)`, `var(--font-brifl)` and `var(--foreground)` in your CSS.

Components

- Import every component from `@brifl/react`. There are no other paths, and no files to copy into the project.
- Use a brifl UI component when there is one, instead of a styled `<button>`, `<input>`, `<select>` or `<table>`.
- To render another element, pass it to `render`, such as `<DialogTrigger render={<Button>Open</Button>} />`. The text or icon goes inside that element, not next to it. There is no `asChild`.
- For a link that looks like a button, use `<Button nativeButton={false} role="link" render={<a href="/briefs" />}>`.
- Use `className` for layout, such as width and margins. Change the look with `variant`, `size` and the theme.
- For a chat, an assistant or an agent, use the components for AI products below. They work with any AI service, and do not fetch or store anything.
- Fields and selects are as wide as the place they are in. In a row of filters, give each a width, such as `w-48`.
- Use one `primary` button per view. Use `secondary` or `text` for the other actions, and `destructive` to confirm that something is deleted.

| You may look for | In brifl UI |
| --- | --- |
| Modal | `Dialog` |
| Sonner, useToast | `toast("Saved")`, with one `Toaster` in the app |
| FAQ | `Accordion` |
| Details, disclosure, “show more” | `Collapsible` |
| Sheet | `Drawer` |
| Alert | `Banner` |
| Label, FormField | `Field` with `FieldLabel`, `FieldDescription` and `FieldError` |
| Toggle for a setting | `Switch`. `Toggle` is a button that stays pressed. |
| Segmented control, button group | `ToggleGroup` with `ToggleGroupItem` |
| InputOTP, verification code | `OtpInput`. `CodeInput` is for source code. |
| Gauge, usage bar | `Meter`. `Progress` is for a task that gets done. |
| Range input | `Slider` |
| Divider | `Separator` |
| Chip, or a badge with text | `Tag`, or `StatusTag` for a state. `Badge` is only for counts. |
| Multi-select, tag input, searchable select | `Combobox`, with `multiple` for several. `Autocomplete` when people can type anything |
| Right click menu | `ContextMenu`, with the items of `DropdownMenu` in it |
| Menu of a desktop app | `Menubar`, with a `DropdownMenu` and a `MenubarTrigger` for each menu |
| Header links, mega menu | `NavigationMenu` |
| Hover card, link preview | `PreviewCard` |
| Data table | `DataTable` with `useDataTable` |
| Button with only an icon | `IconButton`, with an `aria-label` |
| Chat window, message list, scroll area for a chat | `Conversation`, with a `Message` for each message |
| Chat bubble, streamed or Markdown response | `Message` with `MessageText`. Set `streaming` while the reply is written. |
| Chat input, composer, prompt box | `PromptInput` |
| Reasoning, chain of thought, tool call, task list, plan | `AgentSteps` with `AgentStepList` and `AgentStep` |
| Tool confirmation, human in the loop | `Approval` with `ApprovalDetails` |
| Inline citation, references | `Citation`, with a `SourceList` at the end |
| Prompt starters, quick replies | `SuggestionList` with `Suggestion` |
| Text diff, AI rewrite | `SuggestedEdit` |
| Item, list row, settings row, integration row | `ListItem` in a `List` |
| Plan, pricing table | `PricingCard`, one for each plan |
| Template gallery | `TemplateCard`, one for each template |
| New project dialog, template picker | `CreateDialog` |

brifl UI has no sidebar, chart or file upload. Build those with [Base UI](https://base-ui.com/llms.txt) or plain elements, and the colors of the theme. To choose a file, open an `<input type="file" hidden>` from a `Button`. Show the chosen files with `Attachment`. `Input` is not made for files.

Icons

- Take icons from `@phosphor-icons/react`. Their names end in `Icon`, such as `PlusIcon`. In React Server Components, import them from `@phosphor-icons/react/ssr`.
- Pass a button's icon through `startIcon` or `endIcon`. Components set the size of the icons inside them.

Colors and type

- Use theme colors, such as `bg-primary`, `text-muted-foreground` and `border-border`, not hex values or Tailwind's own palette.
- For text in a status color, use the `-strong` shade, such as `text-destructive-strong`. The base shade is hard to read. Behind white text, use `bg-primary` or `bg-destructive-fill`.
- To change the look, set the CSS variables after the theme import. Use `:root` for the light theme and `.dark` for the dark one.
- The class `dark` on `<html>` turns on the dark theme for every component. The theme colors change on their own, so do not add `dark:` classes to brifl UI components or next to theme colors.
- On a pastel color of the palette, such as `bg-brifl-secondary-10`, use `text-brifl-ink`. It stays dark in both themes.
- Headings use `text-heading-1` to `text-heading-4`. The brifl UI typeface is `font-brifl`, and needs `@brifl/react/font.css`.

Accessibility

- Put every form control in a `Field` with a `FieldLabel`. A placeholder is not a label. A control outside a `Field` needs an `aria-label`.
- `FieldLabel` and `FieldError` only work inside a `Field`. Outside one they crash the page, and the type check does not notice.
- Every `Dialog` needs a `DialogTitle`, every `AlertDialog` an `AlertDialogTitle`, and every `Drawer` a `DrawerTitle`.
- Do not skip heading levels. `PageHeaderTitle` is an `<h1>` and `CardTitle` an `<h3>`, so a card right under the page title needs `<CardTitle render={<h2 />}>`.
- Follow “Accessibility: your part” on the page of each component you use.

## Before you finish

1. Run the project's type check. The props are typed, so a wrong name or value shows up there.
2. Open every view, tab and dialog that you changed, if you can run the app, and look for errors in the console. A part outside its parent passes the type check and the build, and then crashes the page.
3. Look at it at the width of a phone too. If you could not open the app, say so.
