# Contributing

The [README](README.md) covers setup and how to add a component.

## Pull requests

1. Work on a branch and open a pull request to `main`. CI must pass before it is merged.
2. If you changed `@brifl/react` in a way its users will notice, run `pnpm changeset`. Pick the version bump, write one line for the changelog, and commit the file it creates.
3. If you changed the package's source but nothing its users will notice, run `pnpm changeset --empty` and commit that file.

CI fails when the package's source changed and there is no changeset. Stories, tests and the website do not need one.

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

1. When changesets reach `main`, a pull request named **Release** appears. It has the next version number and the changelog, and stays up to date as more is merged.
2. Merge it when you want to release. GitHub does not start CI on this pull request by itself. To check it first, run the CI workflow on the `changeset-release/main` branch from the Actions tab.
3. The Release workflow then publishes to npm, tags the commit and creates a GitHub release.

### Turn on publishing

Until this is done, step 3 is skipped.

1. In the repository settings, under **Actions → General**, turn on **Allow GitHub Actions to create and approve pull requests**. The Release pull request needs it.
2. Create the `brifl` organization on npm, which owns the `@brifl` scope.
3. Merge the first **Release** pull request, pull `main`, and publish that version by hand. npm needs the package to exist before the next step.
   ```sh
   npm login
   pnpm install && pnpm build
   pnpm changeset publish
   git push --tags
   ```
4. In the package's settings on npmjs.com, add a trusted publisher: GitHub Actions, repository `ouzozcn/brifl-design-system`, workflow `release.yml`, allowed to publish.
5. In the repository settings, under **Secrets and variables → Actions → Variables**, add `NPM_PUBLISH` with the value `true`.

A trusted publisher expires if nothing is published through it within 2 days, so do steps 4 and 5 shortly before the next release.
