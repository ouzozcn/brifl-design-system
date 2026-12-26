import { Banner, Button } from "@brifl/react";

export default function BannerActions() {
  return (
    <div className="flex w-full max-w-150 flex-col gap-4">
      <Banner
        status="success"
        actions={
          <Button size="sm" variant="secondary">
            Undo
          </Button>
        }
      >
        The brief was deleted
      </Banner>
      <Banner
        actions={
          <>
            <Button size="sm" variant="secondary" className="border-destructive-strong text-destructive-strong">
              Decline
            </Button>
            <Button size="sm">Accept</Button>
          </>
        }
      >
        Clara wants to join your team
      </Banner>
    </div>
  );
}
