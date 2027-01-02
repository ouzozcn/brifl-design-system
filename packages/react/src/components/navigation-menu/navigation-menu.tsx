"use client";

import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu";
import { CaretDownIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { createContext, type ReactElement, type ReactNode, use } from "react";

import { focusRing } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

const PanelContext = createContext(false);

const barLink = [
  "relative inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg px-3 font-brifl text-sm leading-tight font-medium whitespace-nowrap text-foreground no-underline select-none pointer-coarse:h-11",
  "transition-colors hover:bg-muted data-popup-open:bg-muted motion-reduce:transition-none",
  "data-active:bg-accent-strong data-active:text-accent-foreground",
  focusRing,
  "-outline-offset-2",
];

export type NavigationMenuProps = WithClassName<BaseNavigationMenu.Root.Props>;

/** The main links of a website, where some open a panel with more links. Name it with `aria-label`. */
export function NavigationMenu({ className, children, ...props }: NavigationMenuProps): ReactElement {
  return (
    <BaseNavigationMenu.Root data-slot="navigation-menu" {...props} className={cn("max-w-full font-brifl", className)}>
      <BaseNavigationMenu.List
        data-slot="navigation-menu-list"
        className="m-0 flex list-none flex-wrap items-center gap-1 p-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start"
      >
        {children}
      </BaseNavigationMenu.List>
      <BaseNavigationMenu.Portal>
        <BaseNavigationMenu.Positioner
          data-slot="navigation-menu-positioner"
          side={props.orientation === "vertical" ? "right" : "bottom"}
          align="start"
          sideOffset={8}
          collisionPadding={16}
          className={cn(
            "z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-200 ease-out data-instant:transition-none motion-reduce:transition-none",
            // Keeps the panel open while the pointer crosses the gap to it.
            "before:absolute data-[side=bottom]:before:inset-x-0 data-[side=bottom]:before:-top-2 data-[side=bottom]:before:h-2 data-[side=right]:before:inset-y-0 data-[side=right]:before:-left-2 data-[side=right]:before:w-2",
          )}
        >
          <BaseNavigationMenu.Popup
            data-slot="navigation-menu-popup"
            className={cn(
              "relative h-(--popup-height) w-(--popup-width) max-w-(--available-width) origin-(--transform-origin) rounded-xl border border-border bg-popover font-brifl text-popover-foreground shadow-soft outline-none",
              "transition-[opacity,scale,width,height] duration-200 ease-out data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0 motion-reduce:transition-none",
            )}
          >
            <BaseNavigationMenu.Viewport
              data-slot="navigation-menu-viewport"
              className="relative size-full overflow-hidden rounded-[inherit]"
            />
          </BaseNavigationMenu.Popup>
        </BaseNavigationMenu.Positioner>
      </BaseNavigationMenu.Portal>
    </BaseNavigationMenu.Root>
  );
}

export type NavigationMenuItemProps = WithClassName<BaseNavigationMenu.Item.Props>;

/** One place in the bar. It holds a link, or a trigger with its content. */
export function NavigationMenuItem(props: NavigationMenuItemProps): ReactElement {
  return <BaseNavigationMenu.Item data-slot="navigation-menu-item" {...props} />;
}

export type NavigationMenuTriggerProps = WithClassName<BaseNavigationMenu.Trigger.Props>;

/** Opens the panel of its item, on hover or a click. */
export function NavigationMenuTrigger({ className, children, ...props }: NavigationMenuTriggerProps): ReactElement {
  return (
    <BaseNavigationMenu.Trigger data-slot="navigation-menu-trigger" {...props} className={cn(barLink, className)}>
      {children}
      <BaseNavigationMenu.Icon
        data-slot="navigation-menu-icon"
        className="flex text-placeholder transition-transform data-popup-open:rotate-180 data-popup-open:text-foreground motion-reduce:transition-none"
      >
        <CaretDownIcon aria-hidden size={16} />
      </BaseNavigationMenu.Icon>
    </BaseNavigationMenu.Trigger>
  );
}

export type NavigationMenuContentProps = WithClassName<BaseNavigationMenu.Content.Props>;

/** The panel with more links. Set its width and columns with `className`, such as `w-96 grid-cols-2`. */
export function NavigationMenuContent({ className, ...props }: NavigationMenuContentProps): ReactElement {
  return (
    <PanelContext value>
      <BaseNavigationMenu.Content
        data-slot="navigation-menu-content"
        {...props}
        className={cn(
          "grid w-72 max-w-[calc(100vw-2rem)] gap-0.5 p-[7px] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
          className,
        )}
      />
    </PanelContext>
  );
}

export interface NavigationMenuLinkProps extends WithClassName<BaseNavigationMenu.Link.Props> {
  /** A line under the text, for links in a panel. */
  description?: ReactNode;
}

/** A link, in the bar or in a panel. Set `active` on the current page. Pass a router link through `render`. */
export function NavigationMenuLink({
  description,
  className,
  children,
  ...props
}: NavigationMenuLinkProps): ReactElement {
  const inPanel = use(PanelContext);
  return (
    <BaseNavigationMenu.Link
      data-slot="navigation-menu-link"
      closeOnClick={inPanel}
      {...props}
      className={cn(
        inPanel
          ? [
              "flex flex-col gap-1 rounded-lg p-2.5 text-sm leading-tight font-medium text-foreground no-underline",
              "transition-colors hover:bg-muted data-active:bg-accent-strong data-active:text-accent-foreground motion-reduce:transition-none",
              focusRing,
              "-outline-offset-2",
            ]
          : barLink,
        className,
      )}
    >
      {description === undefined ? (
        children
      ) : (
        <>
          <span>{children}</span>
          <span className="leading-normal font-normal text-muted-foreground">{description}</span>
        </>
      )}
    </BaseNavigationMenu.Link>
  );
}
