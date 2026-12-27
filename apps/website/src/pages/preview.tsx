import { type ComponentType, type MouseEvent, useEffect, useRef } from "react";

/** One example without the website around it, for the screen sizes and the new tab of `ExampleFrame`. */
export function PreviewPage({ preview: Preview }: { preview: ComponentType }) {
  // Tells the Accessibility tab that the example works.
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    main.current!.dataset.ready = "true";
  }, []);
  return (
    <main ref={main} className="canvas flex min-h-dvh p-6 md:p-10" onClickCapture={leaveFrame}>
      <div className="m-auto flex max-w-full min-w-0 flex-1 justify-center">
        <Preview />
      </div>
    </main>
  );
}

/** Opens links to other pages in the whole tab, not inside the frame. */
function leaveFrame({ target }: MouseEvent) {
  const link = (target as Element).closest("a");
  if (link && !link.getAttribute("href")?.startsWith("#")) link.target = "_top";
}
