import { DotsThreeIcon, RadioButtonIcon, StarIcon, TextAaIcon, TextAlignLeftIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { List, ListItem, ListItemActions, ListItemContent, ListItemDescription, ListItemMedia, ListItemTitle } from ".";
import { Button, IconButton } from "../button";

const meta = {
  title: "Blocks/List Item",
  component: ListItem,
  subcomponents: { List, ListItemMedia, ListItemContent, ListItemTitle, ListItemDescription, ListItemActions },
} satisfies Meta<typeof ListItem>;

export default meta;
type Story = StoryObj;

/** An app that people can connect, as on the integrations screen. */
export const WithActions: Story = {
  render: () => (
    <List className="max-w-200">
      <ListItem>
        <ListItemMedia className="size-12 bg-brifl-secondary-11 text-brifl-ink">
          <TextAaIcon />
        </ListItemMedia>
        <ListItemContent>
          <ListItemTitle>Type library</ListItemTitle>
          <ListItemDescription>Use the fonts of your brand in every form.</ListItemDescription>
        </ListItemContent>
        <ListItemActions>
          <IconButton variant="text" aria-label="Add Type library to favorites">
            <StarIcon />
          </IconButton>
          <Button>Connect</Button>
        </ListItemActions>
      </ListItem>
    </List>
  ),
};

const onOpen = fn();
const onMore = fn();

/** The questions of a form. A click anywhere on the row opens it, and the menu button works on its own. */
export const Selectable: Story = {
  render: () => (
    <List className="w-85">
      <ListItem>
        <ListItemMedia className="bg-brifl-orange text-brifl-ink">
          <TextAlignLeftIcon />
        </ListItemMedia>
        <ListItemContent>
          {/* The title supplies the button's text, here and below. */}
          {/* oxlint-disable-next-line jsx-a11y/control-has-associated-label */}
          <ListItemTitle render={<button type="button" onClick={onOpen} />}>What problem are we solving?</ListItemTitle>
        </ListItemContent>
      </ListItem>
      <ListItem selected>
        <ListItemMedia className="bg-brifl-secondary-6 text-brifl-ink">
          <RadioButtonIcon />
        </ListItemMedia>
        <ListItemContent>
          {/* oxlint-disable-next-line jsx-a11y/control-has-associated-label */}
          <ListItemTitle render={<button type="button" />}>
            What would be your primary medium for this campaign?
          </ListItemTitle>
        </ListItemContent>
        <ListItemActions>
          <IconButton size="sm" variant="text" aria-label="More actions" onClick={onMore}>
            <DotsThreeIcon />
          </IconButton>
        </ListItemActions>
      </ListItem>
    </List>
  ),
  play: async ({ canvas }) => {
    const [first, second] = canvas.getAllByRole("listitem");
    const { left, top, width, height } = first!.getBoundingClientRect();
    // The far end of the row, where there is no text.
    const target = document.elementFromPoint(left + width - 8, top + height / 2)!;
    await userEvent.click(target);
    await expect(onOpen).toHaveBeenCalledOnce();

    const more = canvas.getByRole("button", { name: "More actions" });
    const box = more.getBoundingClientRect();
    await expect(more).toContainElement(
      document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2) as HTMLElement,
    );
    await userEvent.click(more);
    await expect(onMore).toHaveBeenCalledOnce();

    await expect(second).toHaveAttribute("data-selected");
    await expect(canvas.getByRole("button", { name: /primary medium/ })).toHaveAttribute("aria-current", "true");
  },
};

export const Plain: Story = {
  render: () => (
    <List variant="plain" className="grid w-120 grid-cols-2">
      {["Text", "Single select", "Typography", "Statement"].map((name) => (
        <ListItem key={name}>
          <ListItemMedia className="bg-brifl-secondary-4 text-brifl-ink">
            <TextAaIcon />
          </ListItemMedia>
          <ListItemContent>
            {/* The title supplies the button's text. */}
            {/* oxlint-disable-next-line jsx-a11y/control-has-associated-label */}
            <ListItemTitle render={<button type="button" />}>{name}</ListItemTitle>
          </ListItemContent>
        </ListItem>
      ))}
    </List>
  ),
  play: async ({ canvas }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Text" })).toHaveFocus();
  },
};
