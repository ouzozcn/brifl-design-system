import { Avatar } from "@brifl/react";

export default function AvatarStatus() {
  return (
    <div className="flex gap-8">
      <Avatar size="lg" color="violet" name="Ulrich" status="notification" />
      <Avatar size="lg" color="rose" name="Clara Schmidt" status="online" />
    </div>
  );
}
