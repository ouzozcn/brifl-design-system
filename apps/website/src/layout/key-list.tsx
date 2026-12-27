/** The keys that work in a component, with what they do. */
export function KeyList({ keys }: { keys: [key: string, action: string][] }) {
  return (
    <dl className="divide-y divide-line border-y border-line text-sm">
      {keys.map(([key, action]) => (
        <div key={key} className="flex items-center gap-4 py-3">
          <dt className="w-28 shrink-0">
            <kbd className="rounded-md border border-line bg-panel px-2 py-1 font-mono text-xs">{key}</kbd>
          </dt>
          <dd className="text-quiet">{action}</dd>
        </div>
      ))}
    </dl>
  );
}
