import themeCss from "@brifl/react/theme.css?raw";

const values = new Map(
  [...themeCss.matchAll(/^\s*--([\w-]+):\s*(#[0-9a-f]{6}|rgb\([^)]*\));/gm)].map((match) => [match[1]!, match[2]!]),
);

/** A color from the library's theme, such as `primary` or `color-brifl-blue`. */
export function getColor(token: string) {
  const value = values.get(token);
  if (!value) throw new Error(`No color --${token} in the theme`);
  return value;
}
