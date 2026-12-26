import { HeartIcon } from "@phosphor-icons/react";

export function Hearts() {
  return (
    <>
      <HeartIcon />
      <HeartIcon size={32} weight="fill" />
      <HeartIcon size={32} weight="duotone" color="#c62f32" />
    </>
  );
}
