import { Button, CreateModal } from "@brifl/react";

<CreateModal
  trigger={<Button>New form</Button>}
  title="Create a new form"
  templates={[{ id: "audit", name: "UX audit brief" }]}
  onSelect={(template) => location.assign(`/forms/new?template=${template.id}`)}
  onStartBlank={() => location.assign("/forms/new")}
/>
