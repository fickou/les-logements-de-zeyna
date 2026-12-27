import type { FormEvent } from 'react';
import { useNavigate } from 'react-router';

const field = 'flex flex-1 flex-col gap-1 rounded-md border border-field px-3.5 py-2.5';
const label = 'text-xs font-semibold uppercase text-ink-muted';
const control = 'min-h-6 w-full bg-transparent text-[13px] font-medium outline-offset-4';

export function SearchForm() {
  const navigate = useNavigate();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = new URLSearchParams();
    for (const [name, value] of new FormData(event.currentTarget)) {
      if (typeof value === 'string' && value.trim()) query.set(name, value.trim());
    }
    navigate({ pathname: '/logements', search: query.toString() });
  }

  return (
    <search>
      <form
        onSubmit={submit}
        className="flex flex-col gap-3 rounded-lg bg-white p-4 text-ink md:flex-row md:items-center lg:gap-10"
      >
        <label className={field}>
          <span className={label}>Secteur</span>
          <input name="quartier" placeholder="UGB, Sanar, Saint-Louis" className={control} />
        </label>
        <label className={field}>
          <span className={label}>Type de logement</span>
          <select
            name="typeLogement"
            aria-label="Type de logement"
            defaultValue=""
            className={control}
          >
            <option value="">Chambre, studio, appartement</option>
            <option value="CHAMBRE">Chambre</option>
            <option value="STUDIO">Studio</option>
            <option value="APPARTEMENT">Appartement</option>
          </select>
        </label>
        <label className={field}>
          <span className={label}>Budget mensuel max.</span>
          <input
            name="budgetMax"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="En FCFA"
            className={control}
          />
        </label>
        <button
          type="submit"
          className="min-h-11 rounded-md bg-brand px-10 text-[13px] font-semibold text-white"
        >
          Rechercher
        </button>
      </form>
    </search>
  );
}
