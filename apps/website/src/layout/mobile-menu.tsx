import { Dialog } from "@base-ui/react/dialog";
import { CloseIcon, HamburgerButtonIcon } from "@brifl/icons";
import { useState } from "react";

import { SiteIconButton } from "./icon-button";
import { PageLinks } from "./page-links";

/** The page list on screens that are too small for the sidebar. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={(next) => setOpen(next)}>
      <Dialog.Trigger render={<SiteIconButton aria-label="Menu" className="lg:hidden" />}>
        <HamburgerButtonIcon size={20} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup className="fixed inset-0 z-30 overflow-y-auto overscroll-contain bg-page px-4 pb-12 text-ink transition-opacity outline-none data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none lg:hidden">
          <div className="sticky top-0 mb-4 flex h-14 items-center justify-between bg-page">
            <Dialog.Title className="font-medium">Menu</Dialog.Title>
            <Dialog.Close render={<SiteIconButton aria-label="Close menu" />}>
              <CloseIcon size={20} />
            </Dialog.Close>
          </div>
          <div className="-mx-3">
            <PageLinks onNavigate={() => setOpen(false)} />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
