import { CheckCircleIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { type ComponentType, type ReactNode, useEffect, useId, useRef, useState } from "react";

import type { Control } from "../lib/measure-controls";
import type { Accessibility } from "../lib/pages";
import { KeyList } from "./key-list";
import { RichText } from "./rich-text";

/** The WCAG 2.2 AA minimums, and those of APCA Bronze. Icons need less contrast than text. */
const minimums = {
  text: { ratio: 4.5, lightness: 60 },
  icon: { ratio: 3, lightness: 45 },
  size: 24,
};

/** What is measured from a live example, and what the developer has to know and do. */
export function AccessibilityPanel({
  preview: Preview,
  keyboard,
  yourPart,
}: Accessibility & { preview: ComponentType }) {
  const example = useRef<HTMLDivElement>(null);
  const [controls, setControls] = useState<Control[]>();
  const usable = controls?.some(({ disabled }) => !disabled) ?? true;

  useEffect(() => {
    let active = true;
    // The checks load when they are needed, because most visitors do not open them.
    Promise.all([import("../lib/measure-controls"), document.fonts.ready]).then(([{ measureControls }]) => {
      if (active) setControls(measureControls(example.current!));
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="relative p-4 md:p-6">
      {/* An invisible copy to measure, because the preview has no size while another tab is open. */}
      <div ref={example} inert className="canvas pointer-events-none absolute inset-x-0 top-0 h-0 overflow-hidden opacity-0">
        <Preview />
      </div>

      <table className="w-full border-collapse text-left text-sm max-md:block">
        <caption className="sr-only">Measured in this example</caption>
        <thead className="max-md:sr-only">
          <tr className="border-b border-line text-quiet">
            <th className="py-2 pr-4 font-medium">Screen reader says</th>
            <th className="py-2 pr-4 font-medium">WCAG contrast</th>
            <th className="py-2 pr-4 font-medium">APCA contrast</th>
            <th className="py-2 font-medium">Target size</th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {controls?.map((control, index) => (
            <ControlRow key={index} control={control} />
          ))}
        </tbody>
      </table>

      <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
        <Part title="Keyboard">
          {usable ? (
            <KeyList keys={keyboard} />
          ) : (
            <p className="text-sm leading-relaxed text-quiet">
              Nothing here can be used with the keyboard, because everything is disabled.
            </p>
          )}
        </Part>
        <Part title="Your part">
          <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-quiet marker:text-quiet">
            {yourPart.map((text) => (
              <li key={text}>
                <RichText text={text} />
              </li>
            ))}
          </ul>
        </Part>
      </div>

      <p className="mt-8 border-t border-line pt-4 text-xs leading-relaxed text-quiet">
        Contrast, size, name and role are measured in your browser, in the state the example starts in. The minimums are
        from WCAG 2.2 AA and APCA Bronze. Passing them does not prove that a whole page is accessible.
      </p>
    </div>
  );
}

/** Its title is not a heading, because the tab shows at different levels of a page. */
function Part({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id}>
      <p id={id} className="mb-3 text-sm font-medium text-ink">
        {title}
      </p>
      {children}
    </div>
  );
}

function ControlRow({ control }: { control: Control }) {
  const { name, role, disabled, iconOnly, color, surface, border, ratio, lightness, width, height } = control;
  const minimum = iconOnly ? minimums.icon : minimums.text;
  return (
    <tr className="border-b border-line align-top max-md:block max-md:py-3">
      <th scope="row" className="py-3 pr-4 font-normal max-md:block max-md:p-0">
        <span
          aria-hidden
          style={{ color, background: surface, borderColor: border }}
          className="mr-3 inline-flex size-8 items-center justify-center rounded-md border align-middle font-brifl text-xs font-medium"
        >
          Aa
        </span>
        {!name && <Result pass={false}>No name</Result>}
        <span className="font-medium">{name}</span>, {role}
        {disabled && ", unavailable"}
      </th>
      <Cell label="WCAG contrast">
        {disabled ? (
          <Exempt value={`${round(ratio, 2)}:1`} />
        ) : (
          <>
            <Result pass={ratio >= minimum.ratio}>{round(ratio, 2)}:1</Result>
            <Detail>
              At least {minimum.ratio}:1 for {iconOnly ? "icons" : "text"}
            </Detail>
          </>
        )}
        <Detail>
          <span className="font-mono">{color}</span> on <span className="font-mono">{surface}</span>
        </Detail>
      </Cell>
      <Cell label="APCA contrast">
        {disabled ? (
          <Exempt value={`Lc ${round(lightness)}`} />
        ) : (
          <>
            <Result pass={lightness >= minimum.lightness}>Lc {round(lightness)}</Result>
            <Detail>At least Lc {minimum.lightness}</Detail>
          </>
        )}
      </Cell>
      <Cell label="Target size">
        <Result pass={Math.min(width, height) >= minimums.size}>
          {width} × {height} px
        </Result>
        <Detail>
          At least {minimums.size} × {minimums.size} px
        </Detail>
      </Cell>
    </tr>
  );
}

function Cell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <td className="py-3 pr-4 last:pr-0 max-md:flex max-md:gap-4 max-md:p-0 max-md:pt-3">
      <span className="w-28 shrink-0 text-quiet md:hidden">{label}</span>
      <div>{children}</div>
    </td>
  );
}

function Result({ pass, children }: { pass: boolean; children: ReactNode }) {
  const ResultIcon = pass ? CheckCircleIcon : WarningCircleIcon;
  return (
    <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
      <ResultIcon
        size={16}
        weight="fill"
        aria-label={pass ? "Pass" : "Fail"}
        className={pass ? "text-pass" : "text-fail"}
      />
      <span>{children}</span>
    </span>
  );
}

/** WCAG and APCA do not ask for the usual contrast on what cannot be used. */
function Exempt({ value }: { value: string }) {
  return (
    <>
      <span className="tabular-nums">{value}</span>
      <Detail>No minimum when disabled</Detail>
    </>
  );
}

function Detail({ children }: { children: ReactNode }) {
  return <span className="mt-1 block text-xs text-quiet">{children}</span>;
}

/** Rounds down, so a value just under a minimum never looks like a pass. */
const round = (value: number, digits = 0) => (Math.floor(value * 10 ** digits) / 10 ** digits).toFixed(digits);
