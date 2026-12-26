import { Outlet } from "react-router";

import { PageLinks } from "./page-links";

/** The sidebar and the page next to it. */
export function DocsLayout() {
  return (
    <div className="mx-auto flex w-full max-w-360 flex-1 lg:px-8">
      <div className="sticky top-14 h-[calc(100dvh-3.5rem)] -ml-3 w-59 shrink-0 overflow-y-auto overscroll-contain py-8 pr-4 max-lg:hidden">
        <PageLinks />
      </div>
      <div className="flex min-w-0 flex-1 px-4 lg:pl-8">
        <Outlet />
      </div>
    </div>
  );
}
