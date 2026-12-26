import { Avatar } from "@brifl/react";

const photo =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 56 56'%3E%3Cpath fill='%23303952' d='M0 0h56v56H0z'/%3E%3Ccircle cx='28' cy='22' r='10' fill='%23f8c291'/%3E%3Ccircle cx='28' cy='56' r='20' fill='%23ef5777'/%3E%3C/svg%3E";

export default function AvatarVariants() {
  return (
    <div className="grid w-fit grid-cols-3 items-center gap-8">
      <Avatar size="sm" color="aqua" />
      <Avatar color="amber" />
      <Avatar size="lg" color="violet" />

      <Avatar size="sm" color="aqua" name="Franz Abbott" />
      <Avatar color="amber" name="Clara Schmidt" />
      <Avatar size="lg" color="violet" name="Ulrich" />

      <Avatar size="sm" name="Franz Abbott" src={photo} />
      <Avatar name="Clara Schmidt" src={photo} />
      <Avatar size="lg" name="Ulrich" src={photo} />
    </div>
  );
}
