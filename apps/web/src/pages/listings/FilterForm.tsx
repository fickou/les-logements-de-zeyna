import type { FormEvent } from 'react';
import { Link } from 'react-router';
import type { ListingQuery } from '../../features/listings/listings';

const control =
  'min-h-11 w-full rounded-md border border-field bg-white px-3 text-[13px] font-medium';
const label = 'flex flex-col gap-1 text-xs font-semibold text-ink-muted';

export function FilterForm({
  filters,
  onApply,
}: {
  filters: ListingQuery;
  onApply: (params: URLSearchParams) => void;
}) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    for (const [name, value] of new FormData(event.currentTarget)) {
      if (typeof value === 'string' && value.trim()) params.set(name, value.trim());
    }
    onApply(params);
  }

  return (
    <search>
      <form onSubmit={submit} className="mt-6 flex flex-col gap-3 rounded-md bg-sand p-4">
        <label className={label}>
          Quartier ou zone
          <input name="quartier" defaultValue={filters.quartier} className={control} />
        </label>
        <div className="grid gap-3 md:grid-cols-3">
          <label className={label}>
            Type de logement
            <select
              name="typeLogement"
              aria-label="Type de logement"
              defaultValue={filters.typeLogement ?? ''}
              className={control}
            >
              <option value="">Tous les types</option>
              <option value="CHAMBRE">Chambre</option>
              <option value="STUDIO">Studio</option>
              <option value="APPARTEMENT">Appartement</option>
            </select>
          </label>
          <label className={label}>
            Budget mensuel max. (FCFA)
            <input
              name="budgetMax"
              inputMode="numeric"
              pattern="[0-9]*"
              defaultValue={filters.budgetMax}
              className={control}
            />
          </label>
          <label className={label}>
            Disponible au
            <input
              type="date"
              name="disponibleAu"
              defaultValue={filters.disponibleAu}
              className={control}
            />
          </label>
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <button
            type="submit"
            className="min-h-11 rounded-md bg-brand px-10 text-[13px] font-semibold text-white"
          >
            Rechercher
          </button>
          <Link to="/logements" className="text-center text-xs font-semibold underline">
            Effacer les filtres
          </Link>
        </div>
      </form>
    </search>
  );
}
