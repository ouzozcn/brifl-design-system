import type { CSSProperties } from "react";

/** Colors to try on the home page. White text is readable on each of them. */
export const accents = [
  { name: "brifl blue", color: "#1f4fde" },
  { name: "Teal", color: "#0f766e" },
  { name: "Purple", color: "#5f27cd" },
  { name: "Raspberry", color: "#b4235a" },
  { name: "Ink", color: "#1b2130" },
];

export type Accent = (typeof accents)[number];

/** The theme variables that follow from one main color. The home page applies them, and shows them as code. */
export function getAccentTheme({ color }: Accent): [name: string, value: string][] {
  const mix = (amount: number, other: string) => `color-mix(in oklab, var(--primary) ${amount}%, ${other})`;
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

export const getAccentStyle = (accent: Accent) => Object.fromEntries(getAccentTheme(accent)) as CSSProperties;
