import { homepage } from "@brifl/react/package.json";

/** The address of this website, without a slash at the end. */
export const siteUrl = homepage;

/** Whether the package is on npm. Until then, the website says that it cannot be installed yet. */
export const isReleased: boolean = false;

/** Files on the AI assistants page. `src/lib/docs.ts` writes them. */
export const downloads = { everything: "brifl.md", design: "brifl-design.md", skill: "SKILL.md" };

export const repository = "ouzozcn/brifl-ui";
export const repositoryUrl = `https://github.com/${repository}`;
