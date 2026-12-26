import { Tab, TabPanel, Tabs, TabsList } from "@brifl/react";

<Tabs defaultValue="brief">
  <TabsList aria-label="Campaign">
    <Tab value="brief">Brief</Tab>
    <Tab value="answers">Answers</Tab>
  </TabsList>
  <TabPanel value="brief">The brief</TabPanel>
  <TabPanel value="answers">The answers</TabPanel>
</Tabs>
