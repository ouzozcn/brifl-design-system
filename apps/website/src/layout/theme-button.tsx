import { useDark } from "../lib/theme";
import { SiteIconButton } from "./icon-button";

export function ThemeButton() {
  const [dark, setDark] = useDark();
  return (
    <SiteIconButton aria-label="Dark theme" aria-pressed={dark} onClick={() => setDark(!dark)}>
      <svg viewBox="0 0 16 16" className="size-4.5" aria-hidden>
        <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 4v8a4 4 0 0 0 0-8Z" fill="currentColor" />
      </svg>
    </SiteIconButton>
  );
}
