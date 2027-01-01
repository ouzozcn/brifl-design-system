import { Button, PricingCard, Switch, Tag } from "@brifl/react";
import { CheckIcon } from "@phosphor-icons/react";
import { useState } from "react";

export default function Plans() {
  const [yearly, setYearly] = useState(true);
  const period = yearly ? "per month, billed yearly" : "per month";

  return (
    <div className="flex w-full max-w-250 flex-col items-center gap-6">
      <div className="flex items-center gap-3">
        <Switch aria-label="Pay yearly" checked={yearly} onCheckedChange={setYearly} />
        <span aria-hidden>Pay yearly</span>
        <Tag color="green">Save 20%</Tag>
      </div>
      <div className="grid w-full gap-6 lg:grid-cols-3">
        <PricingCard
          name="Free"
          description="For freelancers and small teams"
          price="Free"
          action={
            <span className="flex items-center gap-2">
              <CheckIcon aria-hidden className="size-5" />
              Current plan
            </span>
          }
          featuresTitle="Includes:"
          features={["Up to 3 editors", "3 integrations", "250 responses a month"]}
        />
        <PricingCard
          name="Basic"
          description="For mid-size teams"
          price={yearly ? "$20" : "$25"}
          period={period}
          action={<Button variant="secondary">Upgrade to Basic</Button>}
          featuresTitle="Everything in Free, plus:"
          features={["Up to 10 editors", "20 integrations", "1,000 responses a month", "Your own branding"]}
        />
        <PricingCard
          name="Pro"
          badge={<Tag color="brand">Most popular</Tag>}
          description="For large teams and agencies"
          price={yearly ? "$48" : "$60"}
          period={period}
          action={<Button>Upgrade to Pro</Button>}
          featuresTitle="Everything in Basic, plus:"
          features={["Unlimited editors", "Unlimited integrations", "10,000 responses a month", "Priority support"]}
        />
      </div>
    </div>
  );
}
