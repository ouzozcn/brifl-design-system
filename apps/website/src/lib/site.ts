import { homepage, version } from "@brifl/react/package.json";

/** The address of this website, without a slash at the end. */
export const siteUrl = homepage;

/** The version stays 0.0.0 until the first release. */
export const isReleased = version !== "0.0.0";

/** Files on the AI assistants page. `src/lib/docs.ts` writes them. */
export const downloads = { everything: "brifl.md", design: "brifl-design.md", skill: "SKILL.md" };

export const repository = "ouzozcn/brifl-design-system";
