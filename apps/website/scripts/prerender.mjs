// Writes one HTML file per page, so pages show before JavaScript loads and search engines can read them.
// Also writes the pages as Markdown, for AI assistants, and the sitemap and robots.txt.
import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const dist = new URL("../dist/", import.meta.url);
const server = new URL("../dist-server/", import.meta.url);

const { files, pages, render } = await import(new URL("entry-server.js", server));
const template = await readFile(new URL("index.html", dist), "utf8");

// Google's install code for Tag Manager, which loads Google Analytics. Keep it as Google gives it.
// It is added here, not in `index.html`, so the dev server and the one-file preview are not counted.
const analytics = `<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5CPRHJ7C"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
    </script>`;
// Vercel sets this to "preview" when it builds a pull request.
const isPullRequest = process.env.VERCEL_ENV === "preview";

/** What apps such as Slack, LinkedIn and X show when people share a link. */
const getLinkPreview = (title, description, url, image) =>
  [
    ["property", "og:type", "website"],
    ["property", "og:site_name", "brifl UI"],
    ["property", "og:title", title],
    ["property", "og:description", description],
    ["property", "og:url", url],
    ["property", "og:image", image.url],
    ["property", "og:image:width", image.width],
    ["property", "og:image:height", image.height],
    ["property", "og:image:alt", image.alt],
    // X takes the rest from the lines above.
    ["name", "twitter:card", "summary_large_image"],
  ]
    .map(([kind, name, value]) => `<meta ${kind}="${name}" content="${escape(String(value))}" />`)
    .join("\n    ");

const escape = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

const homeImage = pages.find(({ path }) => path === "/").image;

for (const { file, path, title, description, hidden, canonical, structuredData, image } of pages) {
  // A new page has no image until `build:images` has run, which needs this build. It gets the one of the home page.
  const hasImage = image && existsSync(new URL(image.file, dist));
  if (image && !hasImage) console.warn(`${path} has no link preview image. Run pnpm --filter website build:images`);
  // Tells AI assistants that open the page where its Markdown version is.
  const markdown = `${path.slice(1)}.md`;
  const alternate = files[markdown] ? `<link rel="alternate" type="text/markdown" href="/${markdown}" />` : "";
  // Without "<", no text can end the script early.
  const search = canonical
    ? `<link rel="canonical" href="${canonical}" />
    ${getLinkPreview(title, description, canonical, hasImage ? image : homeImage)}
    <script type="application/ld+json">${JSON.stringify(structuredData).replaceAll("<", "\\u003c")}</script>`
    : "";
  // Hidden pages are the examples inside frames. Counting them would add visits that nobody made.
  const isCounted = !hidden && !isPullRequest;
  const html = template
    .replace('<meta charset="utf-8" />', (charset) => (isCounted ? `${charset}\n    ${analytics}` : charset))
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + escape(description))
    .replace("</title>", () =>
      hidden ? '</title><meta name="robots" content="noindex" />' : `</title>${alternate}${search}`,
    )
    .replace("<!--app-->", () => render(path));
  const target = new URL(file, dist);
  await mkdir(dirname(target.pathname), { recursive: true });
  await writeFile(target, html);
}
for (const [file, content] of Object.entries(files)) await writeFile(new URL(file, dist), content);
await rm(server, { recursive: true });
console.log(`Wrote ${pages.length} pages`);
