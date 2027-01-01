import { GithubLogoIcon, StarIcon } from "@phosphor-icons/react";

import { repositoryUrl } from "../lib/site";
import { useStars } from "../lib/stars";

const format = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

/** Opens the repository, where people can star it. GitHub does not let another website do that for them. */
export function StarButton() {
  const stars = useStars();

  return (
    <a
      href={repositoryUrl}
      target="_blank"
      rel="noreferrer"
      className="focusable group flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-line px-2 sm:gap-2 sm:px-2.5 text-sm font-medium transition-colors hover:border-quiet/50 hover:bg-panel"
    >
      <GithubLogoIcon size={18} weight="fill" aria-hidden />
      <span className="max-sm:sr-only">Star</span>
      <span className="sr-only"> brifl UI on GitHub</span>
      {stars !== null && (
        <span className="flex items-center gap-1 text-quiet tabular-nums">
          <StarIcon size={14} weight="fill" aria-hidden className="text-[#c57f00] dark:text-[#fed330]" />
          {/* Keeps its place while the number loads, so the header does not move. */}
          <span className="min-w-[1ch]">{stars === undefined ? "" : format.format(stars)}</span>
          {stars !== undefined && <span className="sr-only">{stars === 1 ? "star" : "stars"}</span>}
        </span>
      )}
    </a>
  );
}
