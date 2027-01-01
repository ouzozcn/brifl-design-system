import { Button, TemplateCard } from "@brifl/react";
import { AsteriskIcon, CodeIcon, HeartIcon, PackageIcon } from "@phosphor-icons/react";

const templates = [
  {
    name: "Package design brief",
    icon: <PackageIcon />,
    color: "bg-brifl-secondary-10 text-brifl-ink",
    description: "For pouches, boxes and everything else that holds a product.",
    likes: 242,
  },
  {
    name: "UX audit brief",
    icon: <AsteriskIcon />,
    color: "bg-brifl-secondary-5 text-brifl-ink",
    description: "Find out where people get stuck.",
    likes: 13,
  },
  {
    name: "Front-end brief",
    icon: <CodeIcon />,
    color: "bg-brifl-secondary-4 text-brifl-ink",
    description: "Agree on browsers, devices and deadlines before you start.",
    likes: 102,
  },
];

export default function TemplateGallery() {
  return (
    <div className="grid w-full max-w-250 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {templates.map(({ name, icon, color, description, likes }) => (
        <TemplateCard
          key={name}
          name={name}
          icon={icon}
          iconClassName={color}
          description={description}
          detail={
            <>
              <HeartIcon aria-hidden /> {likes} likes
            </>
          }
          actions={
            <Button size="sm" variant="secondary" aria-label={`Use template: ${name}`}>
              Use template
            </Button>
          }
        />
      ))}
    </div>
  );
}
