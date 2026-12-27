import { BugIcon, ChatDotsIcon, UserIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor } from "storybook/test";

import { Tab, TabPanel, Tabs, TabsList } from ".";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  subcomponents: { TabsList, Tab, TabPanel },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="brief">
      <TabsList aria-label="Campaign">
        <Tab value="brief">Brief</Tab>
        <Tab value="answers">Answers</Tab>
        <Tab value="people">People</Tab>
        <Tab value="history" disabled>
          History
        </Tab>
      </TabsList>
      <TabPanel value="brief">What the campaign should achieve.</TabPanel>
      <TabPanel value="answers">Five people have answered.</TabPanel>
      <TabPanel value="people">Elif and Mert can open this brief.</TabPanel>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    const brief = canvas.getByRole("tab", { name: "Brief" });
    await expect(brief.offsetHeight).toBe(32);
    await userEvent.tab();
    await expect(brief).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}{Enter}");
    await expect(canvas.getByRole("tab", { name: "Answers" })).toHaveAttribute("aria-selected", "true");
    await waitFor(() =>
      expect(canvas.getByRole("tabpanel")).toHaveTextContent("Five people have answered."),
    );
    await userEvent.click(canvas.getByRole("tab", { name: "People" }));
    await waitFor(() => expect(canvas.getByRole("tabpanel")).toHaveTextContent("Elif and Mert"));
  },
};

export const WithIcons: Story = {
  render: () => (
    <Tabs defaultValue="brief">
      <TabsList aria-label="Campaign">
        <Tab value="brief">
          <BugIcon />
          Brief
        </Tab>
        <Tab value="answers">
          <ChatDotsIcon />
          Answers
        </Tab>
        <Tab value="people">
          <UserIcon />
          People
        </Tab>
      </TabsList>
      <TabPanel value="brief">What the campaign should achieve.</TabPanel>
      <TabPanel value="answers">Five people have answered.</TabPanel>
      <TabPanel value="people">Elif and Mert can open this brief.</TabPanel>
    </Tabs>
  ),
};

/** New in code: for settings pages with many sections. */
export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="profile" orientation="vertical" className="w-125">
      <TabsList aria-label="Settings">
        <Tab value="profile">Profile</Tab>
        <Tab value="notifications">Notifications</Tab>
      </TabsList>
      <TabPanel value="profile">Your name and photo.</TabPanel>
      <TabPanel value="notifications">When we send you an e-mail.</TabPanel>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    canvas.getByRole("tab", { name: "Profile" }).focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("tab", { name: "Notifications" })).toHaveFocus();
  },
};
