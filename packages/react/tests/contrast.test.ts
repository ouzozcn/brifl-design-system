import { readFileSync } from "node:fs";

import { APCAcontrast, sRGBtoY } from "apca-w3";
import { beforeEach, describe, expect, it } from "vitest";

const css = readFileSync(new URL("../src/styles/theme.css", import.meta.url), "utf8");
const getTokens = (text: string) =>
  [...text.matchAll(/^\s*--([\w-]+):\s*(#[0-9a-f]{6});/gm)].map((match) => [match[1]!, match[2]!] as const);

const darkCss = /^\.dark \{[^}]*\}/m.exec(css)![0];
const lightTokens = new Map(getTokens(css.replace(darkCss, "")));
const darkTokens = new Map(getTokens(darkCss));
let tokens: Map<string, string>;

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

it("gives every theme variable a dark color", () => {
  const root = /^:root \{[^}]*\}/m.exec(css)![0];
  expect(getTokens(root).map(([name]) => name).filter((name) => !darkTokens.has(name))).toEqual([]);
});

describe.each([
  ["light", lightTokens],
  ["dark", new Map([...lightTokens, ...darkTokens])],
])("%s theme contrast", (_, theme) => {
  beforeEach(() => {
    tokens = theme;
  });

  it.each([
    ["foreground", "background"],
    ["color-brifl-ink", "warning"],
    ["muted-foreground", "background"],
    ["muted-foreground", "muted"],
    ["primary-foreground", "primary"],
    ["primary-foreground", "primary-hover"],
    ["secondary-foreground", "background"],
    ["accent-foreground", "accent-active"],
    ["accent-foreground", "accent-strong"],
    ["primary-foreground", "destructive-fill"],
    ["background", "foreground"],
    ...["background", "card", "popover", "muted"].flatMap((surface) => [
      ["accent-foreground", surface],
      ["placeholder", surface],
      ...["success", "destructive", "warning", "info"].map((status) => [`${status}-strong`, surface]),
    ]),
    // The initials of an Avatar. Indigo, navy, violet and coral have white text.
    ...["secondary-2", "secondary-7", "secondary-8", "coral"].map((color) => ["primary-foreground", `color-brifl-${color}`]),
    ...["teal", "secondary-3", "secondary-4", "secondary-5", "secondary-6", "secondary-10", "secondary-11", "secondary-12"].map(
      (color) => ["color-brifl-ink", `color-brifl-${color}`],
    ),
    ...["orange", "purple", "pink", "yellow", "sky", "green", "red"].map((color) => [
      `color-brifl-${color}-strong`,
      `color-brifl-${color}-subtle`,
    ]),
    ...["success", "destructive", "warning", "info"].map((status) => [`${status}-strong`, `${status}-subtle`]),
  ])("%s on %s is readable as text", (text, surface) => {
    expect(contrast(text as string, surface as string)).toBeGreaterThanOrEqual(4.5);
    // APCA Bronze, for text of up to two lines.
    expect(lightnessContrast(text as string, surface as string)).toBeGreaterThanOrEqual(60);
  });

  it.each([
    ...["background", "card", "popover", "muted"].flatMap((surface) => [
      ["foreground", surface],
      ["muted-foreground", surface],
    ]),
    ...["success", "destructive", "warning", "info"].map((status) => ["foreground", `${status}-subtle`]),
  ])("%s on %s is readable in long text", (text, surface) => {
    // APCA Bronze, for text of three lines or more.
    expect(lightnessContrast(text as string, surface as string)).toBeGreaterThanOrEqual(75);
  });

  it.each(["input", "ring", "primary", "destructive-fill", "color-brifl-amber", "success-strong", "destructive"])(
    "%s is visible as an outline or icon",
    (line) => {
      for (const surface of ["background", "card", "popover"]) {
        expect(contrast(line, surface)).toBeGreaterThanOrEqual(3);
      }
    },
  );

  it("outlines checkboxes, radios and switches clearly enough to find them", () => {
    for (const surface of ["background", "card", "popover", "muted"]) {
      // APCA Bronze, for icons and shapes.
      expect(lightnessContrast("input", surface)).toBeGreaterThanOrEqual(45);
    }
  });
});
