import { APCAcontrast, sRGBtoY } from "apca-w3";
import { computeAccessibleDescription, computeAccessibleName, getRole } from "dom-accessibility-api";

import { contrast } from "./contrast";

/** Two colors that have to differ enough. The minimums are those of WCAG 2.2 AA and APCA Bronze. */
export interface Contrast {
  kind: "text" | "large text" | "icon" | "outline";
  /** Hex colors. The surface includes what shows through a transparent background. */
  color: string;
  surface: string;
  /** The WCAG contrast ratio, from 1 to 21. */
  ratio: number;
  minimumRatio: number;
  /** The APCA lightness contrast, from 0 to about 106. Dark on light and light on dark count the same. */
  lightness: number;
  /** APCA Bronze has none for outlines. */
  minimumLightness?: number;
}

/** The area that takes clicks and taps. */
export interface Target {
  width: number;
  height: number;
  pass: boolean;
  /** Why a target under the minimum passes. */
  exception?: string;
}

/** Something in an example that a screen reader announces. */
export interface Item {
  name: string;
  /** Empty for plain text. */
  role: string;
  states: string[];
  description: string;
  disabled: boolean;
  contrasts: Contrast[];
  /** Only what people can click has one. */
  target?: Target;
  /** How many more items look and work the same. */
  others: number;
}

export interface Group {
  /** The name of the control that opens these items. Without one, they show from the start. */
  opener?: string;
  items: Item[];
}

const minimumTarget = 24;

const controls = [
  "button",
  "a[href]",
  "input:not([type=hidden])",
  "textarea",
  "select",
  ...["button", "checkbox", "switch", "radio", "combobox", "option", "tab", "slider", "treeitem"].map((role) => `[role=${role}]`),
  "[role^=menuitem]",
].join(",");

/** Reads the example on a preview page, then opens each menu, list and panel in it and reads that too. */
export async function measure(page: Document): Promise<Group[]> {
  await page.fonts.ready;
  for (let tries = 0; !page.querySelector("main[data-ready=true]"); tries++) {
    if (tries > 100) throw new Error(`${page.URL} did not start`);
    await wait(50);
  }
  const main = page.querySelector("main")!;
  // Menus and dialogs move the focus when they open, which would take it from the person who reads the page.
  (page.defaultView as Window & typeof globalThis).HTMLElement.prototype.focus = () => {};
  // Animations would delay the menus, and give colors that are halfway.
  const style = page.createElement("style");
  style.textContent = "*, ::before, ::after { transition: none !important; animation: none !important }";
  page.head.append(style);
  const groups: Group[] = [{ items: getItems(main) }];
  const seen = new Set<string>();
  for (const opener of main.querySelectorAll<HTMLElement>("[aria-haspopup], [data-base-ui-tooltip-trigger]")) {
    if (isDisabled(opener)) continue;
    const name = computeAccessibleName(opener);
    const popups = await open(opener);
    const items = popups.flatMap((popup) => getItems(popup));
    await close(page);
    // The same menu on another side or button is listed once.
    const content = items.map(getLook).join();
    if (items.length === 0 || seen.has(content)) continue;
    seen.add(content);
    groups.push({ opener: name, items });
  }
  return groups;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Popups are outside the app's root element. */
const getPopups = (page: Document) =>
  [...page.querySelectorAll<HTMLElement>("body > :not(#root, script, [role=status], [role=alert])")].filter((popup) =>
    [popup, ...popup.querySelectorAll("*")].some((element) => element.clientHeight > 1),
  );

/** A tooltip opens a moment after the mouse arrives. */
function hover(element: Element) {
  element.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse" }));
  element.dispatchEvent(new MouseEvent("mouseenter"));
  element.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
  element.dispatchEvent(new MouseEvent("mousemove", { bubbles: true }));
}

async function open(opener: HTMLElement) {
  const page = opener.ownerDocument;
  const attempts = opener.matches("[aria-haspopup]")
    ? [
        () => opener.click(),
        () => opener.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true })),
      ]
    : [() => hover(opener)];
  for (const attempt of attempts) {
    attempt();
    for (let tries = 0; tries < 30; tries++) {
      await wait(30);
      if (getPopups(page).length === 0) continue;
      await wait(60);
      return getPopups(page);
    }
  }
  return [];
}

async function close(page: Document) {
  for (let tries = 0; tries < 10 && getPopups(page).length > 0; tries++) {
    const target = page.querySelector("[data-open] [tabindex], [data-open]") ?? page.body;
    target.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    await wait(50);
  }
}

/** Walks through the page in reading order. */
function getItems(root: Element): Item[] {
  const items: Item[] = [];
  const add = (item: Omit<Item, "others">) => {
    const same = items.find((other) => getLook(other) === getLook(item));
    if (!same) {
      items.push({ ...item, others: 0 });
    } else if (same.name !== item.name || item.target) {
      same.others++;
    }
  };

  function visit(element: Element) {
    if (element.getAttribute("aria-hidden") === "true" || !isRendered(element)) return;
    const role = getRole(element) ?? "";
    if (element.matches(controls)) {
      if (isVisible(element) || element.matches("input")) add(getControl(element, role));
      return;
    }
    if (["dialog", "alertdialog"].includes(role)) add({ ...getAnnouncement(element, role), contrasts: [] });
    if (["img", "progressbar"].includes(role)) {
      add({ ...getAnnouncement(element, role), contrasts: getContrasts(element) });
      return;
    }
    const text = getOwnText(element);
    if (role === "status" && !element.textContent?.trim()) {
      if (computeAccessibleName(element)) add({ ...getAnnouncement(element, role), contrasts: getContrasts(element) });
    } else if (text) {
      const heading = element.closest("h1, h2, h3, h4, h5, h6");
      add({
        name: text,
        role: heading ? `heading level ${heading.localName[1]}` : "",
        states: [],
        description: "",
        disabled: Boolean(element.closest("[data-disabled]")),
        contrasts: isVisible(element) ? [getTextContrast(element)] : [],
      });
    }
    for (const child of element.children) visit(child);
  }

  visit(root);
  return items;
}

/** Items with the same look are listed once. */
const getLook = ({ name, role, states, description, disabled, contrasts, target }: Omit<Item, "others">) =>
  JSON.stringify([
    role,
    states.filter((state) => !/\d/.test(state)),
    description,
    disabled,
    contrasts,
    !name,
    target && [target.pass, target.exception, target.height],
  ]);

function getControl(element: Element, role: string): Omit<Item, "others"> {
  // Password fields have no role.
  const field = element.matches("[type=password]") ? "password field" : role;
  return { ...getAnnouncement(element, field), contrasts: getContrasts(element), target: getTarget(element) };
}

function getAnnouncement(element: Element, role: string) {
  const states: string[] = [];
  const checked = element.getAttribute("aria-checked");
  if (checked) states.push({ true: "checked", mixed: "partly checked" }[checked] ?? "not checked");
  if (element.getAttribute("aria-selected") === "true") states.push("selected");
  if (element.getAttribute("aria-pressed") === "true") states.push("pressed");
  const expanded = element.getAttribute("aria-expanded");
  if (expanded) states.push(expanded === "true" ? "expanded" : "collapsed");
  if (element.getAttribute("aria-current") === "page") states.push("current page");
  if (element.matches("[aria-required=true], :required")) states.push("required");
  if (element.getAttribute("aria-invalid") === "true") states.push("invalid");
  if (element.matches("[readonly], [aria-readonly=true]")) states.push("read only");
  if (role === "slider" || role === "progressbar") {
    states.push(element.getAttribute("aria-valuetext") ?? element.getAttribute("aria-valuenow") ?? "");
  }
  const disabled = isDisabled(element);
  if (disabled) states.push("unavailable");
  return {
    name: computeAccessibleName(element),
    role,
    states: states.filter(Boolean),
    description: computeAccessibleDescription(element),
    disabled,
  };
}

const isDisabled = (element: Element) => element.matches(":disabled, [aria-disabled=true], [data-disabled]");

const getStyle = (element: Element, pseudo?: string) => element.ownerDocument.defaultView!.getComputedStyle(element, pseudo);

function isRendered(element: Element) {
  const { display, visibility } = getStyle(element);
  return display !== "none" && visibility !== "hidden";
}

/** False for text that only screen readers get. */
function isVisible(element: Element) {
  for (let parent: Element | null = element; parent; parent = parent.parentElement) {
    const { clipPath, opacity, position } = getStyle(parent);
    if (opacity === "0") return false;
    const { width, height } = parent.getBoundingClientRect();
    if (["absolute", "fixed"].includes(position) && ((width <= 1 && height <= 1) || clipPath === "inset(50%)")) return false;
  }
  return true;
}

const getOwnText = (element: Element) =>
  [...element.childNodes]
    .filter(({ nodeType }) => nodeType === Node.TEXT_NODE)
    .map(({ textContent }) => textContent)
    .join("")
    .trim();

/** What people have to see to find and read an element. */
function getContrasts(element: Element): Contrast[] {
  if (element.matches("input:not([type=range]), textarea")) {
    // The code field is transparent, over a colored copy of its text.
    const isCopied = getStyle(element).color === "rgba(0, 0, 0, 0)";
    const text = isCopied ? getWorstText(element.parentElement!) : getTextContrast(element);
    return [text, getOutline(element)].filter((part) => part !== undefined);
  }
  // Colors in a photo are not measured.
  if (element.querySelector("img")) return [];
  const text = getWorstText(element);
  if (!text) return getShapeContrast(element);
  return getRole(element) === "progressbar" ? [text, ...getShapeContrast(element)] : [text];
}

/** The text in an element that is the hardest to read. */
function getWorstText(element: Element): Contrast | undefined {
  return [element, ...element.querySelectorAll("*")]
    .filter((child) => getOwnText(child) && !child.matches("textarea") && isVisible(child))
    .map(getTextContrast)
    .toSorted((a, b) => a.ratio / a.minimumRatio - b.ratio / b.minimumRatio)[0];
}

function getShapeContrast(element: Element): Contrast[] {
  // The handle of a slider is around its input.
  const shape = element.matches("input") ? element.parentElement! : element;
  const icons = [...shape.querySelectorAll("svg")].filter((svg) => isRendered(svg) && isVisible(svg));
  const parts = icons.flatMap((svg) =>
    [...svg.querySelectorAll("path, circle, rect")]
      .flatMap((line) => [getStyle(line).fill, getStyle(line).stroke])
      .filter((color) => color !== "none")
      .map((color) => compare("icon", color, getSurface(svg))),
  );
  // A box, a switch, a handle or a bar is visible by its fill or its outline.
  for (const part of [shape, ...shape.querySelectorAll(":not(svg, svg *)")]) {
    if (!isRendered(part) || !isVisible(part)) continue;
    const { backgroundColor, borderTopColor, borderTopWidth } = getStyle(part);
    const behind = getSurface(part.parentElement);
    parts.push(compare("icon", backgroundColor, behind));
    if (borderTopWidth !== "0px") parts.push(compare("icon", borderTopColor, behind));
  }
  const best = parts.toSorted((a, b) => b.ratio - a.ratio)[0];
  return best ? [best] : [];
}

function getTextContrast(element: Element): Contrast {
  const style = getStyle(element);
  const isPlaceholder = element.matches(":placeholder-shown");
  const size = Number.parseFloat(style.fontSize);
  const weight = Number(style.fontWeight);
  const large = size >= 24 || (size >= 18.66 && weight >= 700);
  const color = isPlaceholder ? getStyle(element, "::placeholder").color : style.color;
  return compare(large ? "large text" : "text", color, getSurface(element));
}

/** The line around a field, which can belong to the group that it is in. */
function getOutline(element: Element) {
  let parent: Element | null = element;
  for (let level = 0; parent && level < 4; level++, parent = parent.parentElement) {
    const { borderTopColor, borderTopWidth } = getStyle(parent);
    const behind = getSurface(parent.parentElement);
    if (borderTopWidth !== "0px" && paint([behind, borderTopColor]) !== behind) {
      return compare("outline", borderTopColor, behind);
    }
  }
  return undefined;
}

const minimums = {
  text: [4.5, 60],
  "large text": [3, 45],
  icon: [3, 45],
  outline: [3, undefined],
} as const;

function compare(kind: Contrast["kind"], front: string, surface: string): Contrast {
  const color = paint([surface, front]);
  const [minimumRatio, minimumLightness] = minimums[kind];
  return {
    kind,
    color,
    surface,
    ratio: contrast(color, surface),
    minimumRatio,
    lightness: Math.abs(Number(APCAcontrast(sRGBtoY(getChannels(color)), sRGBtoY(getChannels(surface))))),
    minimumLightness,
  };
}

/** The part of the page that a click on this element can land on: the element, what extends it, and its label. */
function getArea(element: Element) {
  const shape = element.matches("input[type=range]") ? element.parentElement! : element;
  let { left, right, top, bottom } = shape.getBoundingClientRect();
  const box = { left, right, top, bottom };
  for (const pseudo of ["::before", "::after"]) {
    const extra = getStyle(shape, pseudo);
    if (extra.content === "none" || extra.position !== "absolute") continue;
    // Its position is relative to the inside of the border.
    left = Math.min(left, box.left + shape.clientLeft + Number.parseFloat(extra.left));
    top = Math.min(top, box.top + shape.clientTop + Number.parseFloat(extra.top));
    right = Math.max(right, box.right - shape.clientLeft - Number.parseFloat(extra.right));
    bottom = Math.max(bottom, box.bottom - shape.clientTop - Number.parseFloat(extra.bottom));
  }
  const label = element.closest("label")?.getBoundingClientRect();
  if (label) {
    left = Math.min(left, label.left);
    right = Math.max(right, label.right);
    top = Math.min(top, label.top);
    bottom = Math.max(bottom, label.bottom);
  }
  return { left, right, top, bottom, width: right - left, height: bottom - top };
}

function getTarget(element: Element): Target {
  const area = getArea(element);
  const target = { width: Math.round(area.width), height: Math.round(area.height) };
  if (Math.min(target.width, target.height) >= minimumTarget) return { ...target, pass: true };
  const exception = getException(element, area);
  return { ...target, pass: Boolean(exception), exception };
}

/** The exceptions of WCAG 2.5.8 that apply to a small target. */
function getException(element: Element, area: ReturnType<typeof getArea>) {
  const field = element.getAttribute("aria-controls");
  if (element.matches("[tabindex='-1']") && field && element.ownerDocument.getElementById(field)?.matches("input")) {
    return "The field next to it does the same";
  }
  if (element.matches("a") && getStyle(element).display === "inline") return "Links in text have no minimum";
  const x = (area.left + area.right) / 2;
  const y = (area.top + area.bottom) / 2;
  const radius = minimumTarget / 2;
  const others = [...element.ownerDocument.querySelectorAll(controls)].filter(
    (other) => other !== element && !other.closest("[aria-hidden=true]") && isRendered(other),
  );
  const crowded = others.some((other) => {
    const near = getArea(other);
    const small = Math.min(near.width, near.height) < minimumTarget;
    // Another small target needs its own free circle.
    const [nearX, nearY, room] = small
      ? [(near.left + near.right) / 2, (near.top + near.bottom) / 2, 2 * radius]
      : [Math.max(near.left, Math.min(x, near.right)), Math.max(near.top, Math.min(y, near.bottom)), radius];
    return Math.hypot(nearX - x, nearY - y) < room;
  });
  return crowded ? undefined : "It has enough free space around it";
}

/** The color behind an element: every background up to the page, painted over each other. */
function getSurface(element: Element | null) {
  const layers: string[] = [];
  for (let parent = element; parent; parent = parent.parentElement) {
    layers.unshift(getStyle(parent).backgroundColor);
  }
  return paint(["white", ...layers]);
}

let context: CanvasRenderingContext2D | undefined;

/** Paints CSS colors over each other and gives the result as hex. It reads any color format, such as `oklch()`. */
function paint(layers: string[]) {
  context ??= Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", {
    willReadFrequently: true,
  })!;
  for (const layer of layers) {
    context.fillStyle = layer;
    context.fillRect(0, 0, 1, 1);
  }
  const [r = 0, g = 0, b = 0] = context.getImageData(0, 0, 1, 1).data;
  return `#${[r, g, b].map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

const getChannels = (hex: string) =>
  [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16)) as [number, number, number];
