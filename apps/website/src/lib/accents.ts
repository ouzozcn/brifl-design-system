import type { CSSProperties } from "react";

/** Colors to try on the home page. White text is readable on each of them, and `dark` stands out from a dark page. */
export const accents = [
  { name: "brifl blue", color: "#1f4fde", dark: "#3f6bf0" },
  { name: "Teal", color: "#0f766e", dark: "#0f7f76" },
  { name: "Purple", color: "#5f27cd", dark: "#8055e6" },
  { name: "Raspberry", color: "#b4235a", dark: "#cf3a72" },
  { name: "Ink", color: "#1b2130", dark: "#64708a" },
];

export type Accent = (typeof accents)[number];

/** The theme variables that follow from one main color. The home page applies them, and shows them as code. */
export function getAccentTheme({ color, dark }: Accent, theme: "light" | "dark"): [name: string, value: string][] {
  const mix = (amount: number, other: string) => `color-mix(in oklab, var(--primary) ${amount}%, ${other})`;
  if (theme === "dark") {
    return [
      ["--primary", dark],
      ["--primary-hover", mix(85, "black")],
      ["--primary-active-border", mix(50, "white")],
      ["--accent", mix(12, "var(--card)")],
      ["--accent-strong", mix(30, "var(--card)")],
      ["--accent-foreground", mix(35, "white")],
      ["--ring", mix(50, "white")],
    ];
  }
  return [
    ["--primary", color],
    ["--primary-hover", mix(85, "black")],
    ["--primary-active-border", mix(60, "black")],
    ["--accent", mix(7, "white")],
    ["--accent-strong", mix(12, "white")],
    ["--accent-foreground", "var(--primary)"],
    ["--ring", "var(--primary)"],
  ];
}

/** Both themes in one style, so that the built page is right before its script runs. */
export function getAccentStyle(accent: Accent) {
  const dark = getAccentTheme(accent, "dark");
  return Object.fromEntries(
    getAccentTheme(accent, "light").map(([name, value], index) => [name, `light-dark(${value}, ${dark[index]![1]})`]),
  ) as CSSProperties;
}
