import { DeviceMobileIcon, DotsThreeIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { Card, CardContent, CardDescription, CardFooter, CardMedia, CardTitle } from ".";
import { Button, IconButton } from "../button";

const meta = {
  title: "Components/Card",
  component: Card,
  subcomponents: { CardMedia, CardContent, CardTitle, CardDescription, CardFooter },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/** New in code: Figma has no Card page. The look comes from the dashboard. */
export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardContent>
        <CardTitle>Creative campaign brief</CardTitle>
        <CardDescription>Tell the team what the campaign should achieve, and for whom.</CardDescription>
      </CardContent>
      <CardFooter>
        <Button size="sm">Open</Button>
        <Button size="sm" variant="text">
          Share
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const WithMedia: Story = {
  render: () => (
    <Card className="w-55">
      <CardMedia className="bg-brifl-secondary-10 text-brifl-ink">
        <DeviceMobileIcon />
      </CardMedia>
      <CardContent className="p-2">
        <CardTitle>Mobile App Design</CardTitle>
        <CardDescription>5 Responses</CardDescription>
      </CardContent>
      <CardFooter className="justify-end px-2 pb-2">
        <IconButton size="sm" variant="text" aria-label="More actions">
          <DotsThreeIcon />
        </IconButton>
      </CardFooter>
    </Card>
  ),
};

/** The whole card is one link. Do not put other buttons or links inside it. */
export const AsLink: Story = {
  render: () => (
    // The card supplies the link's content.
    // oxlint-disable-next-line jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label
    <Card className="w-55" render={<a href="#brief" />}>
      <CardContent>
        {/* oxlint-disable-next-line jsx-a11y/heading-has-content -- CardTitle supplies the content. */}
        <CardTitle render={<h2 />}>Web UI Brief</CardTitle>
        <CardDescription>No Response</CardDescription>
      </CardContent>
    </Card>
  ),
  play: async ({ canvas }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: /Web UI Brief/ })).toHaveFocus();
    await expect(canvas.getByRole("heading", { level: 2 })).toBeVisible();
  },
};
