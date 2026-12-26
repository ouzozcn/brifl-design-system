import { Tab, TabPanel, Tabs, TabsList } from "@brifl/react";

export default function VerticalTabs() {
  return (
    <Tabs defaultValue="profile" orientation="vertical" className="w-full max-w-md">
      <TabsList aria-label="Settings">
        <Tab value="profile">Profile</Tab>
        <Tab value="notifications">Notifications</Tab>
      </TabsList>
      <TabPanel value="profile">Your name and photo.</TabPanel>
      <TabPanel value="notifications">When we send you an e-mail.</TabPanel>
    </Tabs>
  );
}
