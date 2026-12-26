import { Tab, TabPanel, Tabs, TabsList } from "@brifl/react";

export default function TabsDemo() {
  return (
    <Tabs defaultValue="brief" className="w-full max-w-md">
      <TabsList aria-label="Campaign">
        <Tab value="brief">Brief</Tab>
        <Tab value="answers">Answers</Tab>
        <Tab value="people">People</Tab>
      </TabsList>
      <TabPanel value="brief">What the campaign should achieve.</TabPanel>
      <TabPanel value="answers">Five people have answered.</TabPanel>
      <TabPanel value="people">Elif and Mert can open this brief.</TabPanel>
    </Tabs>
  );
}
