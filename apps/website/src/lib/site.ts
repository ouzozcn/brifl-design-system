import { homepage } from "@brifl/react/package.json";

/** The address of this website, without a slash at the end. */
export const siteUrl = homepage;

/**
 * The same address as Vercel serves it, for search engines. The sitemap and canonical links should not redirect.
 * Vercel redirects briflui.dev to www. If that changes in its domain settings, change this too.
 */
export const servedUrl = "https://www.briflui.dev";

/** Whether the package is on npm. Until then, the website says that it cannot be installed yet. */
export const isReleased: boolean = false;

/** Files on the AI assistants page. `src/lib/docs.ts` writes them. */
export const downloads = { everything: "brifl.md", design: "brifl-design.md", skill: "SKILL.md" };

export const repository = "ouzozcn/brifl-ui";
export const repositoryUrl = `https://github.com/${repository}`;
