import type { ComponentPage } from "./pages";

export interface Code {
  source: string;
  html: string;
}

const codes = import.meta.glob<Code>("../examples/*/*.tsx", {
  eager: true,
  import: "default",
  query: "?example-code",
});

export function getCode({ slug }: ComponentPage, file: string) {
  const code = codes[`../examples/${slug}/${file}.tsx`];
  if (!code) throw new Error(`No file src/examples/${slug}/${file}.tsx`);
  return code;
}
