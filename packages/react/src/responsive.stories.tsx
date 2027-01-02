import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";

import {
  Avatar,
  Banner,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardTitle,
  Comment,
  CommentText,
  DatePicker,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Field,
  FieldLabel,
  Input,
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogMedia,
  DialogTitle,
  PageHeader,
  PageHeaderActions,
  PageHeaderTitle,
  Pagination,
  PaginationPageSize,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Tab,
  TabPanel,
  Tabs,
  TabsList,
  Tag,
  Tooltip,
} from "./index";

/** Long content on small screens. Each story fails its test when something leaves the screen. */
const meta = {
  title: "Responsive",
  parameters: {
    layout: "fullscreen",
    viewport: {
      options: {
        phone: { name: "Small phone", styles: { width: "320px", height: "640px" }, type: "mobile" },
        sideways: { name: "Phone held sideways", styles: { width: "667px", height: "375px" }, type: "mobile" },
      },
    },
  },
  globals: { viewport: { value: "phone", isRotated: false } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const long = "Autumn campaign for the new neighborhood bakery and its three partner shops";

async function expectNoSidewaysScroll() {
  await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
}

async function expectOnScreen(element: HTMLElement) {
  await waitFor(() => {
    const box = element.getBoundingClientRect();
    void expect(Math.floor(box.left)).toBeGreaterThanOrEqual(0);
    void expect(Math.ceil(box.right)).toBeLessThanOrEqual(window.innerWidth);
    void expect(Math.floor(box.top)).toBeGreaterThanOrEqual(0);
    void expect(Math.ceil(box.bottom)).toBeLessThanOrEqual(window.innerHeight);
  });
}

export const LongContent: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-4 font-brifl">
      <PageHeader>
        <Breadcrumb>
          <BreadcrumbItem>
            <BreadcrumbLink href="#home">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbLink href="#campaigns">Campaigns of this year</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>{long}</BreadcrumbPage>
          </BreadcrumbItem>
        </Breadcrumb>
        <PageHeaderTitle>{long}</PageHeaderTitle>
        <PageHeaderActions>
          <Button>Create Brief</Button>
          <Button variant="secondary">Share Results</Button>
        </PageHeaderActions>
      </PageHeader>
      <Banner status="warning" title={long} onClose={() => {}} actions={<Button size="sm">See plans</Button>}>
        {long}
      </Banner>
      <Tabs defaultValue="brief">
        <TabsList aria-label="Campaign">
          {["Brief", "Answers", "People", "History", "Settings"].map((name) => (
            <Tab key={name} value={name.toLowerCase()}>
              {name}
            </Tab>
          ))}
        </TabsList>
        <TabPanel value="brief">{long}</TabPanel>
      </Tabs>
      <Card>
        <CardContent>
          <CardTitle render={<div />}>{long}</CardTitle>
          <Tag onRemove={() => {}}>{long}</Tag>
        </CardContent>
        <CardFooter>
          <Button size="sm">Open the brief</Button>
          <Button size="sm" variant="secondary">
            Share with team
          </Button>
          <Button size="sm" variant="text">
            Archive
          </Button>
        </CardFooter>
      </Card>
      <Comment avatar={<Avatar name="Clara Schmidt" />} author="Clara Schmidt" detail="User Experience Designer" time="30 mins ago">
        <CommentText>https://example.com/a-very-long-address-that-has-no-spaces-in-it-at-all</CommentText>
      </Comment>
      <Select items={[{ value: "long", label: long }]} defaultValue="long">
        <SelectTrigger aria-label="Campaign" />
        <SelectContent>
          <SelectItem value="long">{long}</SelectItem>
        </SelectContent>
      </Select>
      <Pagination count={20} defaultPage={10}>
        <PaginationPageSize />
      </Pagination>
    </div>
  ),
  play: async ({ canvas }) => {
    await expectNoSidewaysScroll();
    const pages = canvas.getByRole("navigation", { name: "Pagination" });
    const next = canvas.getByRole("button", { name: "Next page" });
    await expect(pages.querySelector("ul")).toContainElement(next);
    const close = canvas.getByRole("button", { name: "Close" }).getBoundingClientRect();
    await expect(close.bottom).toBeLessThan(canvas.getByRole("button", { name: "See plans" }).getBoundingClientRect().top);
    await expect(next.offsetTop).toBe(canvas.getByRole("button", { name: "Previous page" }).offsetTop);
  },
};

export const VerticalTabs: Story = {
  render: () => (
    <Tabs defaultValue="profile" orientation="vertical" className="p-4">
      <TabsList aria-label="Settings">
        <Tab value="profile">Profile</Tab>
        <Tab value="notifications">Notifications</Tab>
      </TabsList>
      <TabPanel value="profile">{long}</TabPanel>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    const list = canvas.getByRole("tablist").getBoundingClientRect();
    await expect(canvas.getByRole("tabpanel").getBoundingClientRect().top).toBeGreaterThanOrEqual(list.bottom);
  },
};

export const OpenMenu: Story = {
  render: () => (
    <div className="flex justify-end p-4">
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger render={<Button variant="secondary">More</Button>} />
        <DropdownMenuContent>
          <DropdownMenuItem>{long}</DropdownMenuItem>
          <DropdownMenuItem>Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  ),
  play: async () => {
    await expectOnScreen(await screen.findByRole("menu"));
    await expectNoSidewaysScroll();
  },
};

export const OpenSelect: Story = {
  render: () => (
    <div className="p-4">
      <Select items={[{ value: "long", label: long }]} defaultValue="long" defaultOpen>
        <SelectTrigger aria-label="Campaign" className="w-40" />
        <SelectContent>
          <SelectItem value="long">{long}</SelectItem>
          <SelectItem value="short">Summer</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
  play: async () => {
    await expectOnScreen(await screen.findByRole("listbox"));
    await expectNoSidewaysScroll();
  },
};

export const OpenCalendar: Story = {
  render: () => (
    <div className="flex justify-end p-4">
      <DatePicker aria-label="Deadline" className="w-40" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button"));
    const popup = await screen.findByRole("dialog");
    await expectOnScreen(popup);
    await expect(popup.scrollWidth).toBeLessThanOrEqual(popup.clientWidth);
  },
};

export const OpenTooltip: Story = {
  render: () => (
    <div className="flex justify-end p-4">
      <Tooltip content={`${long}. ${long}.`} defaultOpen>
        <Button variant="secondary">Share</Button>
      </Tooltip>
    </div>
  ),
  play: async () => {
    await expectOnScreen(await screen.findByText(`${long}. ${long}.`));
  },
};

export const OpenDrawer: Story = {
  render: () => (
    <Drawer defaultOpen>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{long}</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <Field>
            <FieldLabel>Name</FieldLabel>
            <Input />
          </Field>
        </DrawerBody>
        <DrawerFooter>
          <Button variant="text">Cancel</Button>
          <Button>Save and send</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  play: async () => {
    await expectOnScreen(await screen.findByRole("dialog"));
    await expectOnScreen(screen.getByRole("button", { name: "Save and send" }));
  },
};

/** On a phone held sideways, the whole dialog scrolls, so that the picture does not hide the text. */
export const DialogHeldSideways: Story = {
  globals: { viewport: { value: "sideways", isRotated: false } },
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogMedia className="h-50 bg-accent-strong" />
        <DialogHeader>
          <DialogTitle>New features for briflers</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>{long}</DialogDescription>
        </DialogBody>
        <DialogFooter>
          <Button variant="text">Skip</Button>
          <Button>Take tour</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const dialog = await screen.findByRole("dialog");
    await expectOnScreen(dialog);
    const body = screen.getByText(long).parentElement!;
    await expect(body.clientHeight).toBeGreaterThanOrEqual(body.scrollHeight);
    const start = screen.getByRole("button", { name: "Take tour" });
    start.scrollIntoView();
    await expectOnScreen(start);
  },
};
