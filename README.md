# brifl design system

React components for the brifl design system, built with Tailwind CSS and [Base UI](https://base-ui.com), starting from [shadcn/ui](https://ui.shadcn.com).

> In development. Nothing is published to npm yet. Button and the everyday controls (fields, choices, tags, avatars and more) are ready to review.

| Package | Contents |
| --- | --- |
| `@brifl/react` | Components, Tailwind theme and a ready-made stylesheet |

The website with live examples of every component is in `apps/website`.

## Develop

Needs Node 22.13 or later and pnpm 10.

```sh
pnpm install
pnpm website     # http://localhost:5173
pnpm storybook   # http://localhost:6006
```

| Command | What it does |
| --- | --- |
| `pnpm build` | Builds the package |
| `pnpm build:website` | Builds the website into `apps/website/dist` |
| `pnpm test` | Runs every story in a browser, with accessibility checks |
| `pnpm typecheck` | Checks types |
| `pnpm lint` | Checks code style |
| `pnpm check` | Runs the code style, type and package checks together |
| `pnpm check:package` | Checks that the built package installs and resolves correctly |
| `pnpm changeset` | Describes a change for the next release |

The tests need a browser. Run `pnpm --filter @brifl/react exec playwright install chromium` once, or set `CHROME_PATH` to an installed Chrome.

## Add a component

1. Create `packages/react/src/components/<name>/` with the component, its stories and an `index.ts`.
2. Export it from `packages/react/src/index.ts`.
3. Give every variant and state from Figma a story. Behavior goes in the story's `play` function.
4. Add its page to the website:
   - List it in `apps/website/src/lib/pages.ts`, with its guidelines, keyboard keys, examples and exported parts.
   - In `apps/website/src/examples/<slug>/`, add `demo.tsx` (the first example, also shown in the component gallery, with one instance of the component), `usage.tsx` (the import and the smallest use) and one file per listed example.
   - For the Accessibility tab, add `yourPart` to the page: what a developer has to do to keep the component accessible. The tab measures contrast, size, name and role from the buttons and links in each example.
   - Prop tables, search, the sidebar and the Markdown version follow by themselves.
5. Use theme colors such as `bg-primary`, not hex values.
6. Take icons from `@phosphor-icons/react`. Leave the weight at `regular`, and use `bold` for icons of 16 px or smaller that a component draws itself. Those also need `aria-hidden`.

## Versions and releases

`@brifl/react` follows [Semantic Versioning](https://semver.org). A change to the package needs a changeset, which sets the next version number and the changelog. [CONTRIBUTING.md](CONTRIBUTING.md) explains which bump to pick and how a release works.

## Licenses

The code is under the [MIT License](LICENSE). The icons are from [Phosphor](https://phosphoricons.com), also under the MIT License.
