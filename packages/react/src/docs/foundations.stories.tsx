import {
  BellIcon,
  ChatDotsIcon,
  HeartIcon,
  type IconWeight,
  MagnifyingGlassIcon,
  PlusIcon,
  ShareNetworkIcon,
  UserIcon,
} from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = { title: "Foundations", parameters: { layout: "padded" } } satisfies Meta;

export default meta;
type Story = StoryObj;

const statuses = ["success", "destructive", "warning", "info"];
const surfaces = ["background", "foreground", "muted", "muted-foreground", "placeholder", "border", "input"];
const actions = ["primary", "primary-hover", "accent", "accent-active", "disabled", "disabled-foreground"];
const palette = ["blue", "sky", "green", "red", "orange", "purple", "pink", "yellow"];

function Swatches({ title, tokens }: { title: string; tokens: string[] }) {
  return (
    <section>
      <h2 className="mb-4 text-heading-4">{title}</h2>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-4">
        {tokens.map((token) => (
          <li key={token} className="text-sm">
            <div className="mb-2 h-16 rounded-md border border-border" style={{ background: `var(--${token})` }} />
            {token}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Colors ending in `-strong` are accessible additions. The others come from Figma. */
export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-10 font-brifl text-foreground">
      <Swatches title="Actions" tokens={actions} />
      <Swatches title="Surfaces and lines" tokens={surfaces} />
      <Swatches title="Status" tokens={statuses.flatMap((s) => [s, `${s}-subtle`, `${s}-strong`])} />
      <Swatches title="Palette" tokens={palette.map((name) => `color-brifl-${name}`)} />
      <Swatches
        title="Secondary palette"
        tokens={Array.from({ length: 12 }, (_, index) => `color-brifl-secondary-${index + 1}`)}
      />
    </div>
  ),
};

export const Typography: Story = {
  render: () => (
    <div className="flex flex-col gap-6 font-brifl text-foreground">
      <p className="text-heading-1">Heading One</p>
      <p className="text-heading-2">Heading Two</p>
      <p className="text-heading-3">Heading Three</p>
      <p className="text-heading-4">Heading Four</p>
      <p className="text-xl">Large text, 20 px</p>
      <p className="text-base">Body text, 16 px</p>
      <p className="text-sm">Data text, 14 px</p>
      <p className="text-xs">Small text, 12 px</p>
    </div>
  ),
};

const weights: IconWeight[] = ["thin", "light", "regular", "bold", "fill", "duotone"];
const icons = [PlusIcon, MagnifyingGlassIcon, UserIcon, ChatDotsIcon, ShareNetworkIcon, BellIcon, HeartIcon];

/** Icons come from Phosphor, in six weights. `regular` is the default. All icons are on https://phosphoricons.com. */
export const Icons: Story = {
  render: () => (
    <ul className="flex flex-col gap-4 font-brifl text-foreground">
      {weights.map((weight) => (
        <li key={weight} className="flex items-center gap-6">
          <span className="w-20 text-sm">{weight}</span>
          {icons.map((IconComponent) => (
            <IconComponent key={IconComponent.displayName} size={24} weight={weight} aria-hidden />
          ))}
        </li>
      ))}
    </ul>
  ),
};
