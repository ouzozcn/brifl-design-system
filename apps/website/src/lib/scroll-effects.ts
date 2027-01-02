import { type RefObject, useEffect, useEffectEvent } from "react";

import { useReducedMotion } from "./autoplay";

type Effects = typeof import("../pages/home-scroll");

/** Loads GSAP after the page is shown, and runs an effect with it. Does neither for people who want less motion. */
export function useScrollEffect<Target extends HTMLElement>(
  target: RefObject<Target | null>,
  start: (effects: Effects, element: Target) => () => void,
) {
  const reducedMotion = useReducedMotion();
  const onLoad = useEffectEvent(start);

  useEffect(() => {
    // `reducedMotion` is not known yet while React takes over the built page, so ask the browser too.
    if (reducedMotion || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let left = false;
    import("../pages/home-scroll").then(
      (effects) => {
        if (!left) stop = onLoad(effects, target.current!);
      },
      // Without a connection the page stays as it is.
      () => {},
    );
    return () => {
      left = true;
      stop?.();
    };
  }, [target, reducedMotion]);
}
