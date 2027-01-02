import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "@brifl/react";

<NavigationMenu aria-label="Main">
  <NavigationMenuItem>
    <NavigationMenuTrigger>Company</NavigationMenuTrigger>
    <NavigationMenuContent>
      <NavigationMenuLink href="/team">Team</NavigationMenuLink>
    </NavigationMenuContent>
  </NavigationMenuItem>
  <NavigationMenuItem>
    <NavigationMenuLink href="/pricing">Pricing</NavigationMenuLink>
  </NavigationMenuItem>
</NavigationMenu>
