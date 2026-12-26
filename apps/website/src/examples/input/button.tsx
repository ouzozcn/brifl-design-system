import { InputGroup, InputGroupAddon, InputGroupIconButton, InputGroupInput } from "@brifl/react";
import { CheckIcon, CopyIcon, GithubLogoIcon } from "@phosphor-icons/react";
import { useState } from "react";

const repository = "git@github.com:brifl-ds/brifl-design-system.git";

export default function CopyInput() {
  const [copied, setCopied] = useState(false);

  return (
    <InputGroup className="max-w-125">
      <InputGroupAddon variant="filled">
        <GithubLogoIcon />
      </InputGroupAddon>
      <InputGroupInput readOnly aria-label="Repository" value={repository} />
      <InputGroupIconButton
        aria-label={copied ? "Copied" : "Copy"}
        onClick={() => navigator.clipboard.writeText(repository).then(() => setCopied(true))}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </InputGroupIconButton>
    </InputGroup>
  );
}
