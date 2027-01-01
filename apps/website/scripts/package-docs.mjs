// Writes the documentation into the built package as Markdown, for AI assistants that work in an app with brifl UI.
import { mkdir, rm, writeFile } from "node:fs/promises";

const server = new URL("../dist-docs/", import.meta.url);
const target = new URL("../../../packages/react/dist/docs/", import.meta.url);

const { getPackageFiles } = await import(new URL("entry-docs.js", server));
const files = Object.entries(getPackageFiles());
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
for (const [file, content] of files) await writeFile(new URL(file, target), content);
await rm(server, { recursive: true });
console.log(`Wrote ${files.length} documentation files into the package`);
