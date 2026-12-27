// Writes one HTML file per page, so pages show before JavaScript loads and search engines can read them.
// Also writes a Markdown file per component, for AI assistants.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const dist = new URL("../dist/", import.meta.url);
const server = new URL("../dist-server/", import.meta.url);

const { files, pages, render } = await import(new URL("entry-server.js", server));
const template = await readFile(new URL("index.html", dist), "utf8");
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

for (const { file, path, title, description, hidden } of pages) {
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + escape(description))
    .replace("</title>", hidden ? '</title><meta name="robots" content="noindex" />' : "</title>")
    .replace("<!--app-->", () => render(path));
  const target = new URL(file, dist);
  await mkdir(dirname(target.pathname), { recursive: true });
  await writeFile(target, html);
}
for (const [file, content] of Object.entries(files)) await writeFile(new URL(file, dist), content);
await rm(server, { recursive: true });
console.log(`Wrote ${pages.length} pages`);
