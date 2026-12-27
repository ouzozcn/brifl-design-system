import { APCAcontrast, sRGBtoY } from "apca-w3";
import { computeAccessibleName, getRole } from "dom-accessibility-api";

import { contrast } from "./contrast";

/** What an accessibility check can read from one button or link on the page. */
export interface Control {
  name: string;
  role: string;
  disabled: boolean;
  /** It shows an icon and no text, which needs less contrast. */
  iconOnly: boolean;
  /** Hex colors. The surface includes what shows through a transparent background. */
  color: string;
  surface: string;
  border: string;
  /** The WCAG contrast ratio, from 1 to 21. */
  ratio: number;
  /** The APCA lightness contrast, from 0 to about 106. Dark on light and light on dark count the same. */
  lightness: number;
  width: number;
  height: number;
}

/** Measures every button and link in an element. It has to be laid out, but can be invisible. */
export function measureControls(root: HTMLElement): Control[] {
  return [...root.querySelectorAll<HTMLElement>("button, a[href]")].map((element) => {
    const { backgroundColor, borderTopColor, color: textColor } = getComputedStyle(element);
    const behind = getSurface(element.parentElement);
    const surface = paint([behind, backgroundColor]);
    const color = paint([surface, textColor]);
    const { width, height } = element.getBoundingClientRect();
    return {
      name: computeAccessibleName(element),
      role: getRole(element) ?? "",
      disabled: element.matches(":disabled, [aria-disabled=true]"),
      iconOnly: !element.textContent?.trim(),
      color,
      surface,
      border: paint([surface, borderTopColor]),
      ratio: contrast(color, surface),
      lightness: Math.abs(Number(APCAcontrast(sRGBtoY(getChannels(color)), sRGBtoY(getChannels(surface))))),
      width: Math.round(width),
      height: Math.round(height),
    };
  });
}

/** The color behind an element: every background up to the page, painted over each other. */
function getSurface(element: Element | null) {
  const layers: string[] = [];
  for (let parent = element; parent; parent = parent.parentElement) {
    layers.unshift(getComputedStyle(parent).backgroundColor);
  }
  return paint(["white", ...layers]);
}

/** Paints CSS colors over each other and gives the result as hex. It reads any color format, such as `oklch()`. */
function paint(layers: string[]) {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  for (const layer of layers) {
    context.fillStyle = layer;
    context.fillRect(0, 0, 1, 1);
  }
  const [r = 0, g = 0, b = 0] = context.getImageData(0, 0, 1, 1).data;
  return `#${[r, g, b].map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

const getChannels = (hex: string) =>
  [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16)) as [number, number, number];
