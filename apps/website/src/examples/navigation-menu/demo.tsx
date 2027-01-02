import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "@brifl/react";

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuItem>
        <NavigationMenuTrigger>Services</NavigationMenuTrigger>
        <NavigationMenuContent className="w-110 sm:grid-cols-2">
          <NavigationMenuLink href="#branding" description="Logos, colors and a voice">
            Branding
          </NavigationMenuLink>
          <NavigationMenuLink href="#websites" description="From one page to a shop">
            Websites
          </NavigationMenuLink>
          <NavigationMenuLink href="#illustration" description="Drawings in your own style">
            Illustration
          </NavigationMenuLink>
          <NavigationMenuLink href="#packaging" description="Boxes, bottles and labels">
            Packaging
          </NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Company</NavigationMenuTrigger>
        <NavigationMenuContent className="w-48">
          <NavigationMenuLink href="#team">Team</NavigationMenuLink>
          <NavigationMenuLink href="#jobs">Jobs</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink href="#pricing">Pricing</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenu>
  );
}
