import { CodeInput } from "@brifl/react";

/** A small example. A highlighter such as Shiki or Prism knows many more languages. */
function highlight(code: string) {
  return code.split(/(<\/?\w+|"[^"]*")/g).map((part, index) => {
    const color = part.startsWith("<") ? "text-brifl-secondary-5" : part.startsWith('"') && "text-brifl-secondary-4";
    return (
      <span key={index} className={color || undefined}>
        {part}
      </span>
    );
  });
}

export default function Code() {
  return (
    <CodeInput
      className="max-w-125"
      aria-label="HTML code"
      header="HTML"
      highlight={highlight}
      defaultValue={'<div class="media">\n  <h4 class="title">Hello</h4>\n</div>'}
    />
  );
}
