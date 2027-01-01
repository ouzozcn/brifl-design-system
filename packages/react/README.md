# @brifl/react

The React components of brifl UI, built with Tailwind CSS and [Base UI](https://base-ui.com).

```sh
npm install @brifl/react @phosphor-icons/react
```

With Tailwind CSS 4, import the theme in your main stylesheet:

```css
@import "tailwindcss";
@import "@brifl/react/theme.css";
@import "@brifl/react/font.css"; /* Readex Pro, optional */
```

Without Tailwind CSS, import `@brifl/react/styles.css` where your app starts instead of the theme.

```tsx
import { Button } from "@brifl/react";
import { PlusIcon } from "@phosphor-icons/react";

export default function CreateBrief() {
  return <Button startIcon={<PlusIcon />}>Create Brief</Button>;
}
```

Every component has a light and a dark theme. Add the class `dark` to the `html` element to turn on the dark one.

It needs React 19. See [the documentation](https://briflui.dev) for every component.

## AI assistants

The documentation is in this package as Markdown, in `dist/docs/README.md`. To teach your assistant how to use it, run `npx skills add ouzozcn/brifl-ui`.

## License

MIT
