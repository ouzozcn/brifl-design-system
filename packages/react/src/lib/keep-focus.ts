/**
 * After an answer the buttons are gone, and the keyboard focus with them. This moves it to the card with this title,
 * unless people are already somewhere else.
 */
export function keepFocus(titleId: string): void {
  if (document.activeElement && document.activeElement !== document.body) return;
  document.getElementById(titleId)?.closest<HTMLElement>("[role=group]")?.focus({ preventScroll: true });
}
