import { Suggestion, SuggestionList } from "@brifl/react";
import { CalendarBlankIcon, MagnifyingGlassIcon, PencilSimpleLineIcon } from "@phosphor-icons/react";

export default function SuggestionDemo() {
  return (
    <SuggestionList className="max-w-100">
      <Suggestion icon={<PencilSimpleLineIcon />}>Write a brief from my notes</Suggestion>
      <Suggestion icon={<MagnifyingGlassIcon />}>Find projects like this one</Suggestion>
      <Suggestion icon={<CalendarBlankIcon />}>Plan the next four weeks</Suggestion>
    </SuggestionList>
  );
}
