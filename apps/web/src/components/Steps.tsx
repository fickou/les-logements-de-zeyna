/** Suite d’étapes numérotées. */
export function Steps({ items }: { items: ReadonlyArray<readonly [string, string]> }) {
  return (
    <ol className="mt-3 list-decimal space-y-3 pl-5 text-[13px]">
      {items.map(([title, text]) => (
        <li key={title}>
          <strong className="block">{title}</strong>
          {text}
        </li>
      ))}
    </ol>
  );
}
