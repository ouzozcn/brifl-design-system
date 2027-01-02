import { createContext, type RefObject, use, useEffect, useEffectEvent, useState, useSyncExternalStore } from "react";

/** Whether the components in the showcase may move by themselves. */
export const PlayingContext = createContext(false);

const query = "(prefers-reduced-motion: reduce)";

function subscribe(listener: () => void) {
  const media = matchMedia(query);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

/** Whether people asked their device for less motion. */
export const useReducedMotion = () =>
  useSyncExternalStore(
    subscribe,
    () => matchMedia(query).matches,
    () => false,
  );

export function useInView(element: RefObject<Element | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry!.isIntersecting));
    observer.observe(element.current!);
    return () => observer.disconnect();
  }, [element]);
  return inView;
}

/**
 * Plays a component by itself: calls `tick` every `interval` milliseconds. It waits while the pointer is over the
 * component. Once people click or focus something in it, the component is theirs and `tick` is not called again.
 */
export function useAutoplay(interval: number, tick: () => void, onTake?: () => void) {
  const playing = use(PlayingContext);
  const [held, setHeld] = useState(false);
  const [taken, setTaken] = useState(false);
  const runs = playing && !held && !taken;
  const onTick = useEffectEvent(tick);

  useEffect(() => {
    if (!runs) return;
    const timer = setInterval(() => onTick(), interval);
    return () => clearInterval(timer);
  }, [runs, interval]);

  function take() {
    if (taken) return;
    setTaken(true);
    onTake?.();
  }

  return {
    onPointerEnter: () => setHeld(true),
    onPointerLeave: () => setHeld(false),
    onFocusCapture: take,
    onClickCapture: take,
  };
}
