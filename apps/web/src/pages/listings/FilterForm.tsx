import { type ChangeEvent, type FormEvent, type ReactNode, useState } from 'react';
import { Link } from 'react-router';
import type { ListingQuery } from '../../features/listings/listings';

const control =
  'min-h-11 w-full rounded-md border border-field bg-white px-3 text-[13px] font-medium';
const apply = 'mt-2 min-h-10 w-full rounded-md bg-brand text-xs font-semibold text-white';
const chip =
  'cursor-pointer rounded-md border border-line bg-chip px-3 py-2.5 text-xs font-medium';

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
  const [open, setOpen] = useState(false);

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
      <form onSubmit={submit} className="mt-6">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="w-full rounded-full border border-line bg-chip px-4 py-3 text-sm font-semibold md:hidden"
        >
          <span className="block">Rechercher et filtrer</span>
          <span className="block">Quartier · Type · Budget · Disponibilité</span>
        </button>
        <div
          className={`${open ? 'flex' : 'hidden'} mt-3 flex-wrap items-center gap-2.5 md:mt-0 md:flex`}
        >
          <span className="text-[13px] font-semibold">Filtres :</span>
          <Chip title="Zone / quartier">
            <label className="text-xs font-semibold">
              Quartier ou zone
              <input name="quartier" defaultValue={filters.quartier} className={control} />
            </label>
            <button type="submit" className={apply}>
              Appliquer <span className="sr-only">le quartier</span>
            </button>
          </Chip>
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
            <button type="submit" className={apply}>
              Appliquer <span className="sr-only">le budget</span>
            </button>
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
