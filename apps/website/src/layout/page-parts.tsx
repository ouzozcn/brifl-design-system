import type { ReactNode } from "react";

export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="flex flex-col gap-4">
      <h1 className="text-[1.875rem] leading-tight font-light text-info">{title}</h1>
      <p className="max-w-3xl leading-relaxed">{description}</p>
    </header>
  );
}

export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-light text-info-strong">{title}</h2>
      {description && <p className="max-w-3xl leading-relaxed text-muted-foreground">{description}</p>}
      {children}
    </section>
  );
}
