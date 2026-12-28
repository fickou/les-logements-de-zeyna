/** Suite d’étapes numérotées, chaque numéro dans un cercle. */
export function Steps({ items }: { items: ReadonlyArray<readonly [string, string]> }) {
  return (
    <ol className="mt-4 space-y-4">
      {items.map(([title, text], index) => (
        <li key={title} className="flex gap-4">
          <span
            aria-hidden="true"
            className="flex size-[30px] shrink-0 items-center justify-center rounded-full border border-brand bg-white text-xs font-semibold"
          >
            {index + 1}
          </span>
          <span>
            <strong className="block text-sm">{title}</strong>
            <span className="text-[13px] text-ink-muted">{text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
