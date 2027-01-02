import { type CSSProperties, useEffect, useRef } from "react";

/** The smile of the logo, from 1 for sad to 5 for the smile as it is in the logo. */
export type Mood = 1 | 2 | 3 | 4 | 5;

const mouths: Record<Mood, string> = {
  1: "M5 48 C9 36.5 27 36.5 31 48",
  2: "M5 45 C9 40 27 40 31 45",
  3: "M5 43 C9 43 27 43 31 43",
  4: "M4 39 C6 50 30 50 32 39",
  5: "M3.63 36 C3.63 55.2 32.42 55.2 32.42 36",
};

/** How far the eyes move, in the units of the drawing. */
const reach = 4;

/**
 * The eyes and the mouth, for inside an `<svg>`. They fill 36 by 54 units from the top left corner.
 * The eyes follow the pointer, or look around on their own while something is `busy`.
 */
export function FaceDrawing({
  mood = 5,
  busy = false,
  reachDown = reach,
}: {
  mood?: Mood;
  busy?: boolean;
  /** Less than `reach` keeps the eyes clear of the mouth where the face is small. */
  reachDown?: number;
}) {
  const area = useRef<SVGRectElement>(null);
  const eyes = useRef<SVGGElement>(null);

  useEffect(() => {
    if (busy || !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    function look({ clientX, clientY }: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = area.current!.getBoundingClientRect();
        const x = clientX - (box.left + box.width / 2);
        const y = clientY - (box.top + box.height / 3);
        // Close to the face the eyes move less, so they do not jump when the pointer crosses it.
        const distance = Math.max(Math.hypot(x, y), 120);
        eyes.current!.style.transform = `translate(${(x / distance) * reach}px, ${(y / distance) * (y > 0 ? reachDown : reach)}px)`;
      });
    }
    window.addEventListener("pointermove", look, { passive: true });
    return () => {
      window.removeEventListener("pointermove", look);
      cancelAnimationFrame(frame);
    };
  }, [busy, reachDown]);

  return (
    <>
      {/* Not visible. It measures where the face is, because the eyes and the mouth move. */}
      <rect ref={area} y="-5" width="36" height="64" fill="none" />
      <g
        ref={eyes}
        fill="currentColor"
        className={busy ? "animate-look-around" : "transition-transform duration-200 ease-out"}
      >
        <rect width="7.27" height="27.74" rx="3.63" className="origin-center animate-blink [transform-box:fill-box]" />
        <path d="M17.83 30.58c.826.4 1.772.471 2.649.2a3.66 3.66 0 0 0 2.077-1.662l4.312-7.67a1.18 1.18 0 0 1 1.587-.446l2.141 1.136a3.63 3.63 0 0 0 4.922-1.36 3.67 3.67 0 0 0-1.288-4.958l-6.238-3.502a3.69 3.69 0 0 0-5.043 1.336L16.312 25.38c-1.075 1.869-.418 4.26 1.518 5.198Z" />
      </g>
      <path
        d={mouths[mood]}
        style={{ d: `path("${mouths[mood]}")` } as CSSProperties}
        fill="none"
        stroke="currentColor"
        strokeWidth="7.27"
        strokeLinecap="round"
        className={`transition-[d] duration-500 ease-spring motion-reduce:transition-none ${busy ? "animate-wonder" : ""}`}
      />
    </>
  );
}

/** The face of the logo. Its eyes follow the pointer, and its mouth changes with the mood. Only a decoration. */
export function Face({ mood, className, style }: { mood?: Mood; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="-5 -5 46 64" aria-hidden className={className} style={style}>
      <FaceDrawing mood={mood} />
    </svg>
  );
}

/** The face while something loads. It needs no JavaScript, so it also moves in the built HTML. Add the text for screen readers next to it. */
export function LoadingFace({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-5 -5 46 64" aria-hidden className={`text-brand motion-reduce:animate-pulse ${className}`}>
      <FaceDrawing busy />
    </svg>
  );
}
