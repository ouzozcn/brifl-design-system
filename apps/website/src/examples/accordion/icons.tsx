import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@brifl/react";
import { BellIcon, CreditCardIcon, UserIcon } from "@phosphor-icons/react";

export default function AccordionIcons() {
  return (
    <Accordion className="max-w-120">
      <AccordionItem value="profile">
        <AccordionTrigger startIcon={<UserIcon />}>Profile</AccordionTrigger>
        <AccordionContent>Your name, picture and language.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="notifications">
        <AccordionTrigger startIcon={<BellIcon />}>Notifications</AccordionTrigger>
        <AccordionContent>What you get an e-mail about.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="billing" disabled>
        <AccordionTrigger startIcon={<CreditCardIcon />}>Billing</AccordionTrigger>
        <AccordionContent>Only the owner of the team can see this.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
