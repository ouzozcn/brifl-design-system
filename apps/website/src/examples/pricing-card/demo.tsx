import { Button, PricingCard } from "@brifl/react";

export default function PricingCardDemo() {
  return (
    <PricingCard
      className="max-w-85"
      name="Basic"
      description="For mid-size teams"
      price="$20"
      period="per month"
      action={<Button variant="secondary">Upgrade to Basic</Button>}
      featuresTitle={
        <>
          Everything in <strong>Free</strong>, plus:
        </>
      }
      features={["Up to 10 editors", "20 integrations", "1,000 responses a month", "Your own branding", "Webhooks"]}
    />
  );
}
