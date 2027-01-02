import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";

import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from ".";

const meta = {
  title: "Components/Preview Card",
  component: PreviewCard,
  subcomponents: { PreviewCardTrigger, PreviewCardContent },
} satisfies Meta<typeof PreviewCard>;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <p className="font-brifl text-sm">
      The brief is by{" "}
      <PreviewCard>
        <PreviewCardTrigger href="#clara" delay={0} closeDelay={0}>
          Clara Schmidt
        </PreviewCardTrigger>
        <PreviewCardContent>
          <p className="font-medium">Clara Schmidt</p>
          <p className="text-muted-foreground">Designer in Berlin</p>
        </PreviewCardContent>
      </PreviewCard>
      .
    </p>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Clara Schmidt" });
    await userEvent.hover(link);
    const text = await screen.findByText("Designer in Berlin");
    await waitFor(() => expect(text).toBeVisible());
    await userEvent.unhover(link);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByText("Designer in Berlin")).not.toBeInTheDocument());
  },
};
