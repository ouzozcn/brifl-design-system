import { Button, CreateDialog, type CreateDialogTemplate } from "@brifl/react";
import { KanbanIcon, ListChecksIcon, RocketLaunchIcon } from "@phosphor-icons/react";

const templates: CreateDialogTemplate[] = [
  {
    id: "launch",
    name: "Product launch",
    description: "Everything from the first idea to the announcement.",
    icon: <RocketLaunchIcon />,
    iconClassName: "bg-brifl-secondary-11 text-brifl-ink",
  },
  {
    id: "sprint",
    name: "Two-week sprint",
    description: "A board with what to do, what is going on and what is done.",
    icon: <KanbanIcon />,
    iconClassName: "bg-brifl-secondary-12 text-brifl-ink",
  },
  {
    id: "checklist",
    name: "Checklist",
    description: "A plain list of tasks, for small projects.",
    icon: <ListChecksIcon />,
    iconClassName: "bg-brifl-secondary-3 text-brifl-ink",
  },
];

export default function ProjectTemplates() {
  return (
    <CreateDialog
      trigger={<Button variant="secondary">New project</Button>}
      title="Choose a template"
      templates={templates}
      categories={[]}
      onSelect={() => {}}
    />
  );
}
