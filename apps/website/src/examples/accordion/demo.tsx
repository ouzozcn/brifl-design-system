import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@brifl/react";

export default function AccordionDemo() {
  return (
    <Accordion className="max-w-120" defaultValue={["invite"]}>
      <AccordionItem value="invite">
        <AccordionTrigger>Who can answer a brief?</AccordionTrigger>
        <AccordionContent>Everyone you invite by e-mail. They do not need an account.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="edit">
        <AccordionTrigger>Can I change a brief after I send it?</AccordionTrigger>
        <AccordionContent>Yes. People who have answered already get a message about the change.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="export">
        <AccordionTrigger>Can I export the answers?</AccordionTrigger>
        <AccordionContent>You can download them as a PDF or a spreadsheet.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
