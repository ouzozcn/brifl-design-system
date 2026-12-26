# brifl design system

React components for the brifl design system, built with Tailwind CSS and [Base UI](https://base-ui.com), starting from [shadcn/ui](https://ui.shadcn.com).

> In development. Nothing is published to npm yet. Button and the everyday controls (fields, choices, tags, avatars and more) are ready to review.

| Package | Contents |
| --- | --- |
| `@brifl/react` | Components, Tailwind theme and a ready-made stylesheet |
| `@brifl/icons` | 490 icons from [IconPark](https://github.com/bytedance/IconPark), one React component each |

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
| `pnpm build` | Builds both packages |
| `pnpm build:website` | Builds the website into `apps/website/dist` |
| `pnpm test` | Runs every story in a browser, with accessibility checks |
| `pnpm typecheck` | Checks types |
| `pnpm lint` | Checks code style |
| `pnpm changeset` | Describes a change for the next release |

The tests need a browser. Run `pnpm --filter @brifl/react exec playwright install chromium` once, or set `CHROME_PATH` to an installed Chrome.

## Add a component

1. Create `packages/react/src/components/<name>/` with the component, its stories and an `index.ts`.
2. Export it from `packages/react/src/index.ts`.
3. Give every variant and state from Figma a story. Behavior goes in the story's `play` function.
4. Add the component to the website: list it in `apps/website/src/lib/pages.ts` and put its examples in `apps/website/src/examples/<slug>/`.
5. Use theme colors such as `bg-primary`, not hex values.

## Licenses

The code is under the [MIT License](LICENSE). Icon artwork is from IconPark, under Apache 2.0.
