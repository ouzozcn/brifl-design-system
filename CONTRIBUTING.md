# Contributing

The [README](README.md) covers setup and how to add a component.

Everyone who takes part follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Pull requests

1. Work on a branch, [named by its type](#branch-names), and open a pull request to `main`.
2. If you changed `@brifl/react` in a way its users will notice, run `pnpm changeset`. Pick the version bump, write one line for the changelog, and commit the file it creates.
3. If you changed the package's source but nothing its users will notice, run `pnpm changeset --empty` and commit that file.
4. Merge when the **Vercel** check passes.

## Branch names

Name a branch `<type>/<short-description>`, in lowercase words joined by hyphens.

| Type | Use it for | Example |
| --- | --- | --- |
| `feat` | A new component, variant, prop or other feature | `feat/date-range-picker` |
| `fix` | A bug or a visual flaw | `fix/modal-scroll` |
| `docs` | Documentation only | `docs/theming-guide` |
| `refactor` | Code changes that don't change behavior | `refactor/shared-popover` |
| `test` | Tests only | `test/select-keyboard` |
| `chore` | Dependencies, tooling and settings | `chore/update-storybook` |
| `release` | A version release, named by its version number | `release/0.1.0` |

## Checks

The project does not use GitHub Actions. The checks run in two other places:

| Where | What it checks |
| --- | --- |
| Your computer, before each `git push` | Changeset, build, code style, types, package and browser tests |
| Vercel, on each pull request and on `main` | Build, code style, types, package and website |

- `pnpm install` turns on the check before a push. It also blocks direct pushes to `main`.
- Vercel does not run the browser tests or look for a changeset. For a pull request from someone else, check out the branch, then run `pnpm test` and `pnpm changeset status --since=origin/main`.
- A change to the package's source needs a changeset. Stories, tests and the website do not.

## Which version bump

`@brifl/react` follows [Semantic Versioning](https://semver.org).

| Change | Before 1.0 | From 1.0 |
| --- | --- | --- |
| Fixes a bug or a visual flaw | patch | patch |
| Adds a component, variant or prop | minor | minor |
| Removes or renames a component, prop, variant, export or theme color, or raises the needed React version | minor | major |

Before 1.0, start the changeset of a breaking change with **Breaking:** and say what to change. Never pick `major` before 1.0, because that releases 1.0.0.

## Releases

Nobody edits version numbers by hand.

1. Make the release pull request. This sets the next version number and writes the changelog. Run `pnpm changeset status --verbose` to see the next version, and use it in place of `0.1.0` below.
   ```sh
   git switch main && git pull
   git switch -c release/0.1.0
   pnpm changeset version
   git add -A && git commit -m "Release"
   git push -u origin release/0.1.0
   ```
2. Merge it.
3. Publish. This runs every check, publishes to npm, and pushes a tag such as `@brifl/react@0.1.0`.
   ```sh
   git switch main && git pull
   pnpm release
   ```

Before the first release:

- Create the `brifl` organization on npm, which owns the `@brifl` scope, and run `npm login`.
- In the release pull request, set `isReleased` to `true` in `apps/website/src/lib/site.ts`, and remove “not on npm yet” from the README and `skills/build-ui-with-brifl/SKILL.md`. The package includes this text, so it has to be right before you publish.
