/** Choix unique présenté en pastilles, comme dans la maquette. */
export function ChoicePills({
  name,
  legend,
  options,
}: {
  name: string;
  legend: string;
  options: ReadonlyArray<readonly [string, string]>;
}) {
  return (
    <fieldset>
      <legend className="text-xs font-semibold">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2.5">
        {options.map(([value, label], index) => (
          <label key={value} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={value}
              defaultChecked={index === 0}
              className="peer sr-only"
            />
            <span className="block rounded-full border border-line bg-white px-[18px] py-2 text-[13px] font-semibold peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
              {label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
