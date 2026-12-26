import { Link } from "react-router";

/** Text with `names` between backticks and [links](/button) to other pages. */
export function RichText({ text }: { text: string }) {
  return text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return (
        <Link key={index} to={link[2]!} className={linkStyle}>
          {link[1]}
        </Link>
      );
    }
    return part.startsWith("`") ? <InlineCode key={index}>{part.slice(1, -1)}</InlineCode> : part;
  });
}

export const linkStyle =
  "focusable rounded-xs text-ink underline decoration-quiet/50 underline-offset-4 hover:decoration-brand";

export function InlineCode({ children }: { children: string }) {
  return (
    <code className="rounded-md bg-panel px-1.5 py-0.5 font-mono text-[0.875em] [overflow-wrap:anywhere] text-ink">
      {children}
    </code>
  );
}
