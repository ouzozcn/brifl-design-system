let region: HTMLElement | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;

/** Has screen readers read a short message. It sits at the end of the page, so it cannot disturb a layout. */
export function announce(message: string): void {
  if (!region?.isConnected) {
    region = document.createElement("div");
    region.dataset.slot = "announcer";
    region.setAttribute("role", "status");
    region.style.cssText =
      "position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap";
    document.body.append(region);
  }
  const target = region;
  target.textContent = "";
  clearTimeout(timer);
  // Screen readers only notice text that changes in an area they already know.
  timer = setTimeout(() => {
    target.textContent = message;
  }, 100);
}
