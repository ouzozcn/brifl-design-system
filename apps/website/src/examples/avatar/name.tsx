import { Avatar } from "@brifl/react";

export default function AvatarWithName() {
  return (
    <div className="flex items-center gap-2">
      {/* The name is already visible, so screen readers can skip the avatar. */}
      <Avatar color="amber" name="Clara Schmidt" aria-hidden />
      Clara Schmidt
    </div>
  );
}
