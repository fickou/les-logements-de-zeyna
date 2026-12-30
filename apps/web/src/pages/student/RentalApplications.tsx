import { type FormEvent, useState } from 'react';
import { Field } from '../../components/form/Field';
import { shortDate } from '../../features/student/dates';
import {
  type RentalApplication,
  useRentalAction,
  useRentalApplications,
} from '../../features/student/rentals';
import { readForm } from '../../lib/validation';

const labels: Record<RentalApplication['statut'], string> = {
  SOUMISE: 'Envoyée',
  EN_EXAMEN: 'En cours d’examen',
  COMPLEMENT_DEMANDE: 'Complément demandé',
  ACCEPTEE: 'Acceptée',
  REFUSEE: 'Refusée',
  ANNULEE: 'Annulée',
};

const button = 'min-h-10 rounded-md border border-line px-4 text-xs font-semibold';

function Application({ item }: { item: RentalApplication }) {
  const action = useRentalAction(item.id);
  const [confirming, setConfirming] = useState(false);
  const open = ['SOUMISE', 'EN_EXAMEN', 'COMPLEMENT_DEMANDE'].includes(item.statut);

  function complete(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = readForm(event.currentTarget)('message');
    if (message) action.mutate({ kind: 'complete', message });
  }

  return (
    <article className="flex flex-col gap-2 rounded-lg border border-line p-4">
      <div className="flex flex-wrap justify-between gap-2">
        <h3 className="font-semibold">{item.logement}</h3>
        <span className="rounded-full bg-neutral-bg px-3 py-1 text-xs font-semibold">
          {labels[item.statut]}
        </span>
      </div>
      <p className="text-[13px] text-ink-muted">
        N° {item.reference} · entrée souhaitée le {shortDate(item.dateEntreeSouhaitee)}
      </p>
      {item.statut === 'COMPLEMENT_DEMANDE' && (
        <form onSubmit={complete} className="flex flex-col gap-2">
          <Field name="message" type="area" label="Votre complément" />
          <button type="submit" disabled={action.isPending} className={button}>
            Envoyer le complément
          </button>
        </form>
      )}
      {open && (
        <button
          type="button"
          disabled={action.isPending}
          onClick={() => (confirming ? action.mutate({ kind: 'cancel' }) : setConfirming(true))}
          className={`${button} self-start`}
        >
          {confirming ? 'Confirmer l’annulation' : 'Annuler la demande'}
        </button>
      )}
      {action.isError && (
        <p role="alert" className="text-xs text-error">
          {action.error.message}
        </p>
      )}
    </article>
  );
}

/** Section affichée seulement quand il existe des demandes de location. */
export function RentalApplications() {
  const { data } = useRentalApplications();
  if (!data?.items.length) return null;

  return (
    <section aria-labelledby="locations" className="mt-8">
      <h2 id="locations" className="font-serif text-2xl">
        Demandes de location
      </h2>
      <ul className="mt-3 flex flex-col gap-3">
        {data.items.map((item) => (
          <li key={item.id}>
            <Application item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
