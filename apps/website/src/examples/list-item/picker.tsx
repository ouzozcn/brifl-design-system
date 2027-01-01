import {
  Button,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  List,
  ListItem,
  ListItemContent,
  ListItemMedia,
  ListItemTitle,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Tab,
  TabPanel,
  Tabs,
  TabsList,
} from "@brifl/react";
import {
  CalendarBlankIcon,
  CheckSquareIcon,
  HashIcon,
  ImageIcon,
  MagnifyingGlassIcon,
  PaletteIcon,
  PlusIcon,
  QuotesIcon,
  RadioButtonIcon,
  StarIcon,
  TextAaIcon,
  TextAlignLeftIcon,
} from "@phosphor-icons/react";
import { useState } from "react";

const types = [
  { name: "Text", group: "Basics", icon: <TextAlignLeftIcon />, color: "bg-brifl-orange text-brifl-ink" },
  { name: "Date", group: "Basics", icon: <CalendarBlankIcon />, color: "bg-brifl-secondary-2 text-white" },
  { name: "Single select", group: "Basics", icon: <RadioButtonIcon />, color: "bg-brifl-secondary-6 text-brifl-ink" },
  { name: "Multiple select", group: "Basics", icon: <CheckSquareIcon />, color: "bg-brifl-secondary-4 text-brifl-ink" },
  { name: "Number", group: "Basics", icon: <HashIcon />, color: "bg-brifl-secondary-9 text-brifl-ink" },
  { name: "Rating", group: "Basics", icon: <StarIcon />, color: "bg-brifl-secondary-5 text-brifl-ink" },
  { name: "Statement", group: "Design", icon: <QuotesIcon />, color: "bg-brifl-secondary-7 text-white" },
  { name: "Media file", group: "Design", icon: <ImageIcon />, color: "bg-brifl-purple text-white" },
  { name: "Typography", group: "Design", icon: <TextAaIcon />, color: "bg-brifl-yellow text-brifl-ink" },
  { name: "Color palette", group: "Design", icon: <PaletteIcon />, color: "bg-brifl-secondary-11 text-brifl-ink" },
];

export default function QuestionPicker() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button startIcon={<PlusIcon />}>Add question</Button>} />
      <PopoverContent aria-label="Add question" className="flex w-120 flex-col gap-4">
        <InputGroup className="shrink-0">
          <InputGroupAddon>
            <MagnifyingGlassIcon />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            aria-label="Search question types"
            placeholder="Search question types"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </InputGroup>
        <Tabs defaultValue="All" className="shrink-0">
          <TabsList aria-label="Categories">
            {["All", "Basics", "Design"].map((group) => (
              <Tab key={group} value={group}>
                {group}
              </Tab>
            ))}
          </TabsList>
          {["All", "Basics", "Design"].map((group) => (
            <TabPanel key={group} value={group} className="h-60 overflow-y-auto">
              <List variant="plain" className="grid sm:grid-cols-2">
                {types
                  .filter((type) => group === "All" || type.group === group)
                  .filter((type) => type.name.toLowerCase().includes(search.trim().toLowerCase()))
                  .map(({ name, icon, color }) => (
                    <ListItem key={name}>
                      <ListItemMedia className={color}>{icon}</ListItemMedia>
                      <ListItemContent>
                        <ListItemTitle render={<button type="button" onClick={() => setOpen(false)} />}>
                          {name}
                        </ListItemTitle>
                      </ListItemContent>
                    </ListItem>
                  ))}
              </List>
            </TabPanel>
          ))}
        </Tabs>
      </PopoverContent>
    </Popover>
  );
}
