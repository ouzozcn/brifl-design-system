import { Banner } from "@brifl/react";

export default function BannerTitle() {
  return (
    <Banner status="warning" title="Your plan ends in three days" className="max-w-150">
      After that, people can still read your briefs, but nobody can change them or add new ones.
    </Banner>
  );
}
