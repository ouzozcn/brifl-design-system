---
name: build-ui-with-brifl
description: Build or change React interfaces with the brifl design system (@brifl/react). Use when a project depends on @brifl/react or imports from it, or when someone asks for brifl components, a brifl theme, or a screen in the brifl look.
---

# Build UI with brifl

`@brifl/react` is a React component library on top of Base UI and Tailwind CSS. It is not shadcn/ui, although its color names match, so component names and props differ from what you may expect.

## Find the documentation

1. If the package is installed, read `node_modules/@brifl/react/dist/docs/README.md`. It lists every page, and matches the installed version. In a monorepo, look in the `node_modules` of the app that uses it.
2. Otherwise fetch https://brifl-design-system.vercel.app/llms.txt.

Before you use a component, read its page. It has working examples, every prop that brifl adds, and what you have to do for accessibility. Do not guess props.

If `npm install @brifl/react` says the package does not exist, brifl has not been released to npm yet. Say so, and do not install a package with a similar name.

## Rules

Setup

- brifl needs React 19. Install `@brifl/react` and `@phosphor-icons/react`.
- With Tailwind CSS 4, import `@brifl/react/theme.css` after `tailwindcss` in the main stylesheet. Without Tailwind, import `@brifl/react/styles.css` once where the app starts. Never use both.
- Without Tailwind, utility classes such as `max-w-sm` in `className` and in the examples do nothing. Write your own CSS for layout.
- Wrap the app in one `TooltipProvider`.

Components

- Import every component from `@brifl/react`. There are no other paths, and no files to copy into the project.
- Use a brifl component when there is one, instead of a styled `<button>`, `<input>`, `<select>` or `<table>`.
- To render another element, pass it to `render`, such as `<ModalTrigger render={<Button>Open</Button>} />`. There is no `asChild`.
- For a link that looks like a button, use `<Button nativeButton={false} role="link" render={<a href="/briefs" />}>`.
- Use `className` for layout, such as width and margins. Change the look with `variant`, `size` and the theme.
- Use one `primary` button per view. Use `secondary` or `text` for the other actions, and `destructive` to confirm that something is deleted.

| You may look for | In brifl |
| --- | --- |
| Dialog, AlertDialog | `Modal`, with `role="alertdialog"` on `ModalContent` for a warning |
| Sheet | `Drawer` |
| Alert | `Banner` |
| Label, FormField | `Field` with `FieldLabel`, `FieldDescription` and `FieldError` |
| Toggle | `Switch` |
| Slider | `Range` |
| Separator | `Divider` |
| Chip, or a badge with text | `Tag`, or `StatusTag` for a state. `Badge` is only for counts. |
| Combobox | `Select` with `searchable`, or `Autocomplete` when people can type anything |
| Data table | `DataTable` with `useDataTable` |
| Button with only an icon | `IconButton`, with an `aria-label` |

brifl has no toast, accordion, sidebar or chart. Build those with [Base UI](https://base-ui.com/llms.txt) or plain elements, and the colors of the theme.

Icons

- Take icons from `@phosphor-icons/react`. Their names end in `Icon`, such as `PlusIcon`. In React Server Components, import them from `@phosphor-icons/react/ssr`.
- Pass a button's icon through `startIcon` or `endIcon`. Components set the size of the icons inside them.

Colors and type

- Use theme colors, such as `bg-primary`, `text-muted-foreground` and `border-border`, not hex values or Tailwind's own palette.
- For text in a status color, use the `-strong` shade, such as `text-destructive-strong`. The base shade is too light to read.
- To change the look, set the CSS variables after the theme import. brifl has no dark theme, so do not add `dark:` classes to its components.
- Headings use `text-heading-1` to `text-heading-4`. The brifl typeface is `font-brifl`, and needs `@brifl/react/font.css`.

Accessibility

- Put every form control in a `Field` with a `FieldLabel`. A placeholder is not a label. A control outside a `Field` needs an `aria-label`.
- Every `Modal` needs a `ModalTitle`, and every `Drawer` a `DrawerTitle`.
- Follow “Accessibility: your part” on the page of each component you use.

## Before you finish

Run the project's type check. The props are typed, so a wrong name or value shows up there.
