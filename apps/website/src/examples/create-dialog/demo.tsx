import { Button, CreateDialog, type CreateDialogTemplate } from "@brifl/react";
import { AsteriskIcon, CodeIcon, HeartIcon, PackageIcon, PlusIcon, WaveformIcon } from "@phosphor-icons/react";
import { useState } from "react";

const templates: CreateDialogTemplate[] = [
  {
    id: "package",
    name: "Package design brief",
    description: "For pouches, boxes and everything else that holds a product.",
    icon: <PackageIcon />,
    iconClassName: "bg-brifl-secondary-10 text-brifl-ink",
    detail: <Likes count={242} />,
    categories: ["Design"],
  },
  {
    id: "audit",
    name: "UX audit brief",
    description: "Find out where people get stuck in an app.",
    icon: <AsteriskIcon />,
    iconClassName: "bg-brifl-secondary-5 text-brifl-ink",
    detail: <Likes count={13} />,
    categories: ["Design", "Development"],
  },
  {
    id: "front-end",
    name: "Front-end brief",
    description: "Agree on browsers, devices and deadlines before you start.",
    icon: <CodeIcon />,
    iconClassName: "bg-brifl-secondary-4 text-brifl-ink",
    detail: <Likes count={102} />,
    categories: ["Development"],
  },
  {
    id: "sound",
    name: "Sound design brief",
    description: "For the intro and outro of a podcast or video.",
    icon: <WaveformIcon />,
    iconClassName: "bg-brifl-secondary-6 text-brifl-ink",
    detail: <Likes count={42} />,
    categories: ["Sound"],
  },
];

export default function CreateDialogDemo() {
  const [created, setCreated] = useState("");

  return (
    <div className="flex flex-col items-center gap-3">
      <CreateDialog
        trigger={<Button startIcon={<PlusIcon />}>New form</Button>}
        title="Create a new form"
        templates={templates}
        onSelect={(template) => setCreated(template.name)}
        onStartBlank={() => setCreated("Empty form")}
        onPreview={(template) => window.open(`#${template.id}`)}
      />
      <p role="status" className="min-h-5 text-sm text-muted-foreground">
        {created && `Created: ${created}`}
      </p>
    </div>
  );
}

function Likes({ count }: { count: number }) {
  return (
    <>
      <HeartIcon aria-hidden /> {count} likes
    </>
  );
}
