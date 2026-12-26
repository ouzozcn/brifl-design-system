import { Tab, TabPanel, Tabs, TabsList } from "@brifl/react";
import { ChatDotsIcon, FileTextIcon, UserIcon } from "@phosphor-icons/react";

export default function TabsWithIcons() {
  return (
    <Tabs defaultValue="brief" className="w-full max-w-md">
      <TabsList aria-label="Campaign">
        <Tab value="brief">
          <FileTextIcon />
          Brief
        </Tab>
        <Tab value="answers">
          <ChatDotsIcon />
          Answers
        </Tab>
        <Tab value="people" disabled>
          <UserIcon />
          People
        </Tab>
      </TabsList>
      <TabPanel value="brief">What the campaign should achieve.</TabPanel>
      <TabPanel value="answers">Five people have answered.</TabPanel>
    </Tabs>
  );
}
