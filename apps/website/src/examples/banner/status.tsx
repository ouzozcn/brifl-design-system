import { Banner } from "@brifl/react";

export default function BannerStatus() {
  return (
    <div className="flex w-full max-w-150 flex-col gap-4">
      <Banner status="info">A new version is ready</Banner>
      <Banner status="success">Your brief has been sent</Banner>
      <Banner status="warning">Your plan ends in three days</Banner>
      <Banner status="error">Your brief could not be sent</Banner>
    </div>
  );
}
