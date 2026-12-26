import { Card, CardContent, CardTitle, Tag } from "@brifl/react";
import { Link } from "react-router";

import { CodeBlock } from "../layout/code-block";
import { PageHeader, Section } from "../layout/page-parts";
import { allPages, components, foundations, planned, type PlainPage } from "../lib/pages";
import setup from "../snippets/setup.css?example-code";
import usage from "../snippets/usage.tsx?example-code";

const [overview] = foundations;

export function OverviewPage() {
  return (
    <>
      <PageHeader title={overview!.title} description={overview!.description} />
      <Section title="Foundations">
        <PageGrid pages={allPages.slice(1, foundations.length)} />
      </Section>
      <Section title="Components">
        <PageGrid pages={components} />
      </Section>
      <Section title="Planned" description="These are designed and will be added next.">
        <ul className="flex flex-wrap gap-2">
          {planned.map((name) => (
            <li key={name} className="flex">
              <Tag>{name}</Tag>
            </li>
          ))}
        </ul>
      </Section>
      <Section
        title="Use it in your app"
        description="brifl is not on npm yet. After the first release, add @brifl/react and @brifl/icons to an app with React 19 and Tailwind CSS 4."
      >
        <div className="rounded-md border border-border bg-muted/50">
          <CodeBlock {...setup} />
        </div>
        <div className="rounded-md border border-border bg-muted/50">
          <CodeBlock {...usage} />
        </div>
      </Section>
    </>
  );
}

function PageGrid({ pages }: { pages: PlainPage[] }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-6">
      {pages.map(({ slug, title }) => (
        <li key={slug}>
          <Card
            render={<Link to={`/${slug}`} />}
            className="border border-border shadow-none! hover:border-primary hover:shadow-none!"
          >
            <CardContent>
              <CardTitle className="font-normal">{title}</CardTitle>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
