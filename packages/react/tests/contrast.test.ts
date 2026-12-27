import { readFileSync } from "node:fs";

import { APCAcontrast, sRGBtoY } from "apca-w3";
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

/** The APCA lightness contrast, from 0 to about 106. Dark on light and light on dark count the same. */
function lightnessContrast(text: string, surface: string) {
  const [textY, surfaceY] = [text, surface].map((name) => {
    const hex = tokens.get(name);
    if (!hex) throw new Error(`No hex value for --${name}`);
    const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));
    return sRGBtoY([r, g, b]);
  });
  return Math.abs(Number(APCAcontrast(textY!, surfaceY!)));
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
    // The initials of an Avatar. Indigo, navy, violet and coral have white text.
    ...["secondary-2", "secondary-7", "secondary-8", "coral"].map((color) => ["primary-foreground", `color-brifl-${color}`]),
    ...["teal", "secondary-3", "secondary-4", "secondary-5", "secondary-6", "secondary-10", "secondary-11", "secondary-12"].map(
      (color) => ["foreground", `color-brifl-${color}`],
    ),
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
    // APCA Bronze, for text of up to two lines.
    expect(lightnessContrast(text as string, surface as string)).toBeGreaterThanOrEqual(60);
  });

  it.each([
    ["foreground", "background"],
    ["muted-foreground", "background"],
    ["muted-foreground", "muted"],
    ...["success", "destructive", "warning", "info"].map((status) => ["foreground", `${status}-subtle`]),
  ])("%s on %s is readable in long text", (text, surface) => {
    // APCA Bronze, for text of three lines or more.
    expect(lightnessContrast(text as string, surface as string)).toBeGreaterThanOrEqual(75);
  });

  it.each(["input", "ring", "color-brifl-amber", "success-strong", "destructive"])("%s is visible as an outline or icon", (line) => {
    expect(contrast(line, "background")).toBeGreaterThanOrEqual(3);
  });
});
