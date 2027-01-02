import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@brifl/react";

export default function AccordionMultiple() {
  return (
    <Accordion multiple className="max-w-120" defaultValue={["goal", "budget"]}>
      <AccordionItem value="goal">
        <AccordionTrigger>Goal</AccordionTrigger>
        <AccordionContent>Get 500 new sign-ups before the summer.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="audience">
        <AccordionTrigger>Audience</AccordionTrigger>
        <AccordionContent>Designers who work on their own.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="budget">
        <AccordionTrigger>Budget</AccordionTrigger>
        <AccordionContent>Up to €5,000, for ads and pictures.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
