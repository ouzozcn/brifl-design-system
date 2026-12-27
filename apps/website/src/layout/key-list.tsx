/** The keys that work in a component, with what they do. */
export function KeyList({ keys }: { keys: [key: string, action: string][] }) {
  return (
    <dl className="divide-y divide-line border-y border-line text-sm">
      {keys.map(([key, action]) => (
        <div key={key} className="flex items-center gap-4 py-3">
          <dt className="flex w-28 shrink-0 flex-wrap gap-1">
            {key.split(", ").map((name) => (
              <kbd key={name} className="rounded-md border border-line bg-panel px-2 py-1 font-mono text-xs">
                {name}
              </kbd>
            ))}
          </dt>
          <dd className="text-quiet">{action}</dd>
        </div>
      ))}
    </dl>
  );
}
