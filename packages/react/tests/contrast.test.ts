import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("../src/styles/theme.css", import.meta.url), "utf8");
const tokens = new Map(
  [...css.matchAll(/^\s*--([\w-]+):\s*(#[0-9a-f]{6});/gm)].map((match) => [match[1], match[2]]),
);

function luminance(name: string) {
  const hex = tokens.get(name);
  if (!hex) throw new Error(`No hex value for --${name}`);
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [light = 0, dark = 0] = [luminance(a), luminance(b)].toSorted((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

describe("theme contrast", () => {
  it.each([
    ["foreground", "background"],
    ["foreground", "warning"],
    ["muted-foreground", "background"],
    ["muted-foreground", "muted"],
    ["placeholder", "background"],
    ["placeholder", "muted"],
    ["primary-foreground", "primary"],
    ["primary-foreground", "primary-hover"],
    ["secondary-foreground", "background"],
    ["accent-foreground", "accent-active"],
    ["accent-foreground", "accent-strong"],
    ["primary-hover", "accent-strong"],
    ["primary", "muted"],
    ...["orange", "purple", "pink", "yellow", "sky", "green", "red"].map((color) => [
      `color-brifl-${color}-strong`,
      `color-brifl-${color}-subtle`,
    ]),
    ...["success", "destructive", "warning", "info"].flatMap((status) => [
      [`${status}-strong`, "background"],
      [`${status}-strong`, `${status}-subtle`],
    ]),
  ])("%s on %s is readable as text", (text, surface) => {
    expect(contrast(text as string, surface as string)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(["input", "ring"])("%s is visible as a control outline", (line) => {
    expect(contrast(line, "background")).toBeGreaterThanOrEqual(3);
  });
});
