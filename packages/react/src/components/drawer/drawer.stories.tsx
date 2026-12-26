import { PlusIcon, UserIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";

import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSide,
  DrawerTitle,
  DrawerTrigger,
} from ".";
import { Button } from "../button";
import { Field, FieldLabel } from "../field";
import { Input } from "../input";
import { Select, SelectContent, SelectItem, SelectTrigger } from "../select";

const meta = {
  title: "Components/Drawer",
  component: Drawer,
  subcomponents: {
    DrawerTrigger,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerBody,
    DrawerDescription,
    DrawerFooter,
    DrawerClose,
  },
  parameters: { docs: { story: { inline: false, height: "480px" } } },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

const people = { elif: "Elif", mert: "Mert" };
const permissions = { view: "Can view", edit: "Can edit" };

export const Default: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger render={<Button>Share</Button>} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Share this brief</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <DrawerDescription>The people you add can open the brief right away.</DrawerDescription>
          <Field name="message">
            <FieldLabel>Message</FieldLabel>
            <Input placeholder="Say what you need from them" />
          </Field>
          <div className="flex flex-wrap gap-4">
            <Field name="user" className="w-60">
              <FieldLabel>Select user</FieldLabel>
              <Select items={people}>
                <SelectTrigger startIcon={<UserIcon />} placeholder="Select user" />
                <SelectContent>
                  <SelectItem value="elif">Elif</SelectItem>
                  <SelectItem value="mert">Mert</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field name="permission" className="w-60">
              <FieldLabel>Permission</FieldLabel>
              <Select items={permissions}>
                <SelectTrigger placeholder="Select an option" />
                <SelectContent>
                  <SelectItem value="view">Can view</SelectItem>
                  <SelectItem value="edit">Can edit</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Button variant="text" startIcon={<PlusIcon />} className="self-start">
            Add user
          </Button>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose
            render={
              <Button variant="text" className="text-muted-foreground">
                Cancel
              </Button>
            }
          />
          <DrawerClose render={<Button>Save</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Share" });
    await userEvent.click(trigger);
    const drawer = await screen.findByRole("dialog", { name: "Share this brief" });
    await waitFor(() =>
      expect(Math.abs(drawer.getBoundingClientRect().right - window.innerWidth)).toBeLessThanOrEqual(1),
    );
    await expect(drawer.getBoundingClientRect().height).toBe(window.innerHeight);

    // A list inside the drawer opens above it, and Escape closes only the list.
    await userEvent.click(screen.getByRole("combobox", { name: "Permission" }));
    const option = await screen.findByRole("option", { name: "Can edit" });
    await waitFor(() => expect(option).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("option", { name: "Can edit" })).not.toBeInTheDocument());
    await expect(drawer).toBeVisible();

    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

/** New in code: Figma shows no edge. The right is the default. */
export const Sides: Story = {
  render: () => (
    <div className="flex gap-4">
      {(["left", "right", "top", "bottom"] satisfies DrawerSide[]).map((side) => (
        <Drawer key={side} side={side}>
          <DrawerTrigger render={<Button variant="secondary">{side}</Button>} />
          <DrawerContent className={side === "left" || side === "right" ? "w-100" : undefined}>
            <DrawerHeader>
              <DrawerTitle>From the {side}</DrawerTitle>
            </DrawerHeader>
            <DrawerBody>
              <DrawerDescription>Swipe it back to close it.</DrawerDescription>
            </DrawerBody>
            <DrawerFooter>
              <DrawerClose render={<Button size="sm">Close</Button>} />
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const side of ["left", "right", "top", "bottom"] as const) {
      await userEvent.click(canvas.getByRole("button", { name: side }));
      const drawer = await screen.findByRole("dialog", { name: `From the ${side}` });
      const edge = { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight }[side];
      await waitFor(() =>
        expect(Math.abs(drawer.getBoundingClientRect()[side] - edge)).toBeLessThanOrEqual(1),
      );
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    }
  },
};
