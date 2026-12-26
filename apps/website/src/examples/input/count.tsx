import {
  CharacterCount,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Textarea,
} from "@brifl/react";
import { useState } from "react";

export default function InputsWithCount() {
  const [title, setTitle] = useState("");
  const [story, setStory] = useState("");

  return (
    <div className="flex w-full max-w-125 flex-col gap-6">
      <InputGroup>
        <InputGroupInput
          aria-label="Title"
          placeholder="Let’s type a short title"
          maxLength={20}
          value={title}
          onValueChange={setTitle}
        />
        <InputGroupAddon>
          <CharacterCount value={title} max={20} />
        </InputGroupAddon>
      </InputGroup>
      <div className="flex flex-col gap-2">
        <Textarea
          aria-label="Story"
          placeholder="Let’s type a good story"
          maxLength={240}
          value={story}
          onValueChange={setStory}
        />
        <CharacterCount value={story} max={240} className="self-end" />
      </div>
    </div>
  );
}
