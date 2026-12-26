import { Empty } from "@brifl/react";
import { ChatCircleDotsIcon } from "@phosphor-icons/react";

export default function EmptyIcon() {
  return <Empty icon={<ChatCircleDotsIcon weight="fill" />}>Nobody has written a comment yet</Empty>;
}
