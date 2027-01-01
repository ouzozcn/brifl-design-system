import { Button, TemplateCard } from "@brifl/react";
import { HeartIcon, PackageIcon } from "@phosphor-icons/react";

export default function TemplateCardDemo() {
  return (
    <TemplateCard
      className="max-w-70"
      name="Package design brief"
      icon={<PackageIcon />}
      iconClassName="bg-brifl-secondary-10 text-brifl-ink"
      description="For pouches, boxes and everything else that holds a product."
      detail={
        <>
          <HeartIcon aria-hidden /> 242 likes
        </>
      }
      actions={
        <>
          <Button size="sm">Use template</Button>
          <Button size="sm" variant="secondary">
            Preview
          </Button>
        </>
      }
    />
  );
}
