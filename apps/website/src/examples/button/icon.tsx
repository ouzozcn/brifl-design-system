import { Button } from "@brifl/react";
import { ChatDotsIcon, PlusIcon, ShareNetworkIcon } from "@phosphor-icons/react";

export default function ButtonsWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button startIcon={<PlusIcon />}>Create Brief</Button>
      <Button variant="secondary" endIcon={<ShareNetworkIcon />}>
        Share Results
      </Button>
      <Button variant="text" startIcon={<ChatDotsIcon />}>
        Comment
      </Button>
    </div>
  );
}
