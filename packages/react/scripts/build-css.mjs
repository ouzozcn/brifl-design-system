// Copies the theme and compiles styles.css for apps that do not use Tailwind.
import { execFileSync } from "node:child_process";
import { copyFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = new URL("..", import.meta.url);
const path = (file) => fileURLToPath(new URL(file, root));

await copyFile(path("src/styles/theme.css"), path("dist/theme.css"));
await copyFile(path("src/styles/font.css"), path("dist/font.css"));

// Compiled from dist, so `@source` in theme.css reads the built components, as it does in an app.
await copyFile(path("src/styles/standalone.css"), path("dist/standalone.css"));
execFileSync(
  path("node_modules/.bin/tailwindcss"),
  ["-i", path("dist/standalone.css"), "-o", path("dist/styles.css"), "--minify"],
  { cwd: path("."), stdio: "inherit" },
);
await rm(path("dist/standalone.css"));
