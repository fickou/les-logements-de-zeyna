import { type ChangeEvent, type FormEvent, type ReactNode, useRef } from 'react';
import { Link } from 'react-router';
import type { ListingQuery } from '../../features/listings/listings';

const control =
  'min-h-11 w-full rounded-md border border-field bg-white px-3 text-[13px] font-medium';
const chip =
  'cursor-pointer rounded-md border border-line bg-sand px-3 py-2.5 text-xs font-medium';

/** Bouton de filtre qui déplie son contrôle. Un seul reste ouvert à la fois. */
function Chip({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details name="filtres" className="relative">
      <summary className={`list-none ${chip}`}>
        {title} <span aria-hidden="true">▾</span>
      </summary>
      <div className="absolute left-0 z-10 mt-1 w-60 rounded-md border border-line bg-white p-3 shadow-lg">
        {children}
      </div>
    </details>
  );
}

export function FilterForm({
  filters,
  onApply,
}: {
  filters: ListingQuery;
  onApply: (params: URLSearchParams) => void;
}) {
  const zone = useRef<HTMLInputElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    for (const [name, value] of new FormData(event.currentTarget)) {
      if (typeof value === 'string' && value.trim()) params.set(name, value.trim());
    }
    onApply(params);
  }

  const applyNow = (event: ChangeEvent<HTMLSelectElement | HTMLInputElement>) =>
    event.currentTarget.form?.requestSubmit();
  const active = Object.keys(filters).some((name) => name !== 'page');

  return (
    <search>
      <form onSubmit={submit} className="mt-3 max-w-[819px]">
        <div className="flex flex-col gap-3 rounded-lg border border-line bg-sand p-3.5 md:flex-row md:items-end md:gap-10 lg:gap-[62px]">
          <label className="flex flex-1 flex-col gap-1 text-xs font-semibold uppercase text-ink-muted">
            Rechercher un logement
            <span className="flex items-center rounded-full border border-line bg-white pr-4">
              <input
                ref={zone}
                name="quartier"
                aria-label="Quartier ou zone"
                placeholder="Quartier ou zone"
                defaultValue={filters.quartier}
                className="min-h-10 w-full rounded-full bg-transparent px-4 text-base font-normal normal-case text-ink"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="size-4 fill-none stroke-ink stroke-[1.6]"
              >
                <circle cx="7" cy="7" r="5" />
                <path d="m11 11 3.5 3.5" />
              </svg>
            </span>
          </label>
          <button
            type="submit"
            className="min-h-[46px] rounded-md bg-brand px-5 text-[13px] font-semibold text-white md:w-[111px]"
          >
            Rechercher
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 lg:mt-8">
          <span className="text-[13px] font-semibold">Filtres :</span>
          <button type="button" onClick={() => zone.current?.focus()} className={chip}>
            Zone / quartier <span aria-hidden="true">▾</span>
          </button>
          <Chip title="Type de logement">
            <select
              name="typeLogement"
              aria-label="Type de logement"
              defaultValue={filters.typeLogement ?? ''}
              onChange={applyNow}
              className={control}
            >
              <option value="">Tous les types</option>
              <option value="CHAMBRE">Chambre</option>
              <option value="STUDIO">Studio</option>
              <option value="APPARTEMENT">Appartement</option>
            </select>
          </Chip>
          <Chip title="Budget">
            <label className="text-xs font-semibold">
              Budget mensuel max. (FCFA)
              <input
                name="budgetMax"
                inputMode="numeric"
                pattern="[0-9]*"
                defaultValue={filters.budgetMax}
                className={control}
              />
            </label>
          </Chip>
          <Chip title="Disponibilité">
            <label className="text-xs font-semibold">
              Disponible au
              <input
                type="date"
                name="disponibleAu"
                defaultValue={filters.disponibleAu}
                onChange={applyNow}
                className={control}
              />
            </label>
          </Chip>
          {active && (
            <Link to="/logements" className="text-xs font-semibold underline">
              Effacer les filtres
            </Link>
          )}
        </div>
      </form>
    </search>
  );
}
