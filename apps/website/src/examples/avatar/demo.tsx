import { Avatar } from "@brifl/react";

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="lg" color="violet" name="Ulrich" status="online" />
      <Avatar size="lg" color="amber" name="Clara Schmidt" />
      <Avatar size="lg" color="aqua" name="Franz Abbott" status="notification" />
    </div>
  );
}
