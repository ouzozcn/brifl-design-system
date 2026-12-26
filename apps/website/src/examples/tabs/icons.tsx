import { CommentIcon, FileDisplayIcon, UserIcon } from "@brifl/icons";
import { Tab, TabPanel, Tabs, TabsList } from "@brifl/react";

export default function TabsWithIcons() {
  return (
    <Tabs defaultValue="brief" className="w-full max-w-md">
      <TabsList aria-label="Campaign">
        <Tab value="brief">
          <FileDisplayIcon />
          Brief
        </Tab>
        <Tab value="answers">
          <CommentIcon />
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
