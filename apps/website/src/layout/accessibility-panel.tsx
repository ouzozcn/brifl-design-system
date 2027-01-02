import { CheckCircleIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { Fragment, type ReactNode, useId, useState } from "react";

import type { Contrast, Group, Item } from "../lib/measure";
import type { Accessibility } from "../lib/pages";
import { LoadingFace } from "./face";
import { KeyList } from "./key-list";
import { RichText } from "./rich-text";

/** What is measured from a live example, and what the developer has to know and do. */
export function AccessibilityPanel({ path, title, keyboard, yourPart }: Accessibility & { path: string; title: string }) {
  const [groups, setGroups] = useState<Group[] | "failed">();
  const items = Array.isArray(groups) ? groups.flatMap((group) => group.items) : [];
  const measured = items.length > 0;

  return (
    <div className="relative p-4 md:p-6">
      {!groups && <Measurer path={path} title={title} onDone={setGroups} />}
      <p role="status" className="text-sm text-quiet empty:hidden">
        {!groups && (
          <span className="flex items-center gap-3">
            <LoadingFace className="h-8" />
            Measuring the example…
          </span>
        )}
        {groups === "failed" && "The example could not be measured. Open the tab again to retry."}
        {groups && groups !== "failed" && !measured && "Screen readers skip this example, and nothing in it can be used."}
      </p>

      {measured && (
        <table className="w-full border-collapse text-left text-sm max-md:block">
          <caption className="sr-only">Measured in this example</caption>
          <thead className="max-md:sr-only">
            <tr className="border-b border-line text-quiet">
              <th className="py-2 pr-4 font-medium">Screen reader says</th>
              <th className="w-[27%] py-2 pr-4 font-medium">WCAG contrast</th>
              <th className="w-[17%] py-2 pr-4 font-medium">APCA contrast</th>
              <th className="w-[20%] py-2 font-medium">Target size</th>
            </tr>
          </thead>
          {Array.isArray(groups) &&
            groups.map((group, index) => (
              <tbody key={index} className="max-md:block">
                {group.opener !== undefined && (
                  <tr className="border-b border-line bg-panel max-md:block">
                    <th scope="rowgroup" colSpan={4} className="px-3 py-2 font-medium max-md:block">
                      After “{group.opener}” opens
                    </th>
                  </tr>
                )}
                {group.items.map((item, row) => (
                  <ItemRow key={row} item={item} />
                ))}
              </tbody>
            ))}
        </table>
      )}

      <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
        <Part title="Keyboard">
          <Keyboard keys={keyboard} items={measured ? items : undefined} />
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

/** Opens the example's own page out of sight, because measuring opens its menus and dialogs. */
function Measurer({ path, title, onDone }: { path: string; title: string; onDone: (groups: Group[] | "failed") => void }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-0 overflow-hidden opacity-0">
      {/* oxlint-disable-next-line react/iframe-missing-sandbox -- It is a page of this website. */}
      <iframe
        inert
        tabIndex={-1}
        title={`${title}, to measure`}
        src={path}
        className="h-225 w-full"
        onLoad={async ({ currentTarget }) => {
          try {
            // The checks load when they are needed, because most visitors do not open them.
            const { measure } = await import("../lib/measure");
            onDone(await measure(currentTarget.contentDocument!));
          } catch (error) {
            console.error(error);
            onDone("failed");
          }
        }}
      />
    </div>
  );
}

function Keyboard({ keys, items }: { keys: Accessibility["keyboard"]; items?: Item[] }) {
  const controls = items?.filter(({ target }) => target);
  const text = "text-sm leading-relaxed text-quiet";
  if (controls?.length === 0) return <p className={text}>There is nothing to use with the keyboard.</p>;
  if (controls?.every(({ disabled }) => disabled)) {
    return <p className={text}>Nothing here can be used with the keyboard, because everything is disabled.</p>;
  }
  if (keys.length > 0) return <KeyList keys={keys} />;
  return <p className={text}>{controls ? "The buttons and links work as usual, with Tab and Enter." : "–"}</p>;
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

/** Roles in the words of a screen reader. Other roles are already the same. */
const roles: Record<string, string> = {
  alertdialog: "alert dialog",
  combobox: "combo box",
  img: "image",
  menuitem: "menu item",
  menuitemcheckbox: "menu item",
  menuitemradio: "menu item",
  progressbar: "progress bar",
  radio: "radio button",
  searchbox: "search field",
  textbox: "text field",
};

function ItemRow({ item }: { item: Item }) {
  const { name, role, states, description, disabled, contrasts, target, others } = item;
  const [main] = contrasts;
  const isText = main?.kind === "text" || main?.kind === "large text";
  return (
    <tr className="border-b border-line align-top max-md:block max-md:py-3">
      <th scope="row" className="py-3 pr-4 font-normal [overflow-wrap:anywhere] max-md:flow-root max-md:p-0">
        {main && (
          <span
            aria-hidden
            style={{ color: main.color, background: main.surface }}
            className="float-left mr-3 flex size-8 items-center justify-center rounded-md border border-line font-brifl text-xs font-medium"
          >
            {isText ? "Aa" : <span className="size-3 rounded-full bg-current" />}
          </span>
        )}
        <span className="block overflow-hidden pt-1.5">
          {!name && role && <Result pass={false}>No name</Result>}
          <span className="font-medium">{shorten(name)}</span>
          {[role && (roles[role] ?? role), ...states].filter(Boolean).map((part) => `, ${part}`)}
          {description && <Detail>Then: {shorten(description)}</Detail>}
          {others > 0 && <Detail>And {others} more like it</Detail>}
        </span>
      </th>
      <Cell label="WCAG contrast">
        {contrasts.length === 0 && <None />}
        {contrasts.map((contrast) => (
          <Fragment key={contrast.kind}>
            <Measurement
              value={`${round(contrast.ratio, 2)}:1`}
              pass={contrast.ratio >= contrast.minimumRatio}
              minimum={`${contrast.minimumRatio}:1 for ${kinds[contrast.kind]}`}
              disabled={disabled}
            />
            <Detail>
              <span className="font-mono">{contrast.color}</span> on <span className="font-mono">{contrast.surface}</span>
            </Detail>
          </Fragment>
        ))}
      </Cell>
      <Cell label="APCA contrast">
        {contrasts.length === 0 && <None />}
        {contrasts.map(
          ({ kind, lightness, minimumLightness }) =>
            minimumLightness && (
              <Measurement
                key={kind}
                value={`Lc ${round(lightness)}`}
                pass={lightness >= minimumLightness}
                minimum={`Lc ${minimumLightness} for ${kinds[kind]}`}
                disabled={disabled}
              />
            ),
        )}
      </Cell>
      <Cell label="Target size">
        {target ? (
          <>
            <Result pass={target.pass}>
              {target.width} × {target.height} px
            </Result>
            <Detail>{target.exception ?? "At least 24 × 24 px"}</Detail>
          </>
        ) : (
          <None />
        )}
      </Cell>
    </tr>
  );
}

const kinds: Record<Contrast["kind"], string> = {
  text: "text",
  "large text": "large text",
  icon: "icons and shapes",
  outline: "the outline",
};

function Cell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <td className="py-3 pr-4 last:pr-0 max-md:flex max-md:gap-4 max-md:p-0 max-md:pt-3 max-md:has-data-none:hidden md:pt-4.5">
      <span className="w-28 shrink-0 text-quiet md:hidden">{label}</span>
      <div>{children}</div>
    </td>
  );
}

function None() {
  return (
    <span data-none aria-label="Does not apply" className="text-quiet">
      –
    </span>
  );
}

function Measurement(props: { value: string; pass: boolean; minimum: string; disabled: boolean }) {
  const { value, pass, minimum, disabled } = props;
  return (
    <div className="not-first:mt-3">
      {/* WCAG and APCA do not ask for the usual contrast on what cannot be used. */}
      {disabled ? <span className="tabular-nums">{value}</span> : <Result pass={pass}>{value}</Result>}
      <Detail>{disabled ? "No minimum when disabled" : `At least ${minimum}`}</Detail>
    </div>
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

function Detail({ children }: { children: ReactNode }) {
  return <span className="mt-1 block text-xs text-quiet">{children}</span>;
}

const shorten = (text: string) => (text.length > 90 ? `${text.slice(0, 90).trimEnd()}…` : text);

/** Rounds down, so a value just under a minimum never looks like a pass. */
const round = (value: number, digits = 0) => (Math.floor(value * 10 ** digits) / 10 ** digits).toFixed(digits);
