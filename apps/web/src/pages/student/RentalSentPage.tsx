import { Link, Navigate, useLocation } from 'react-router';
import { Steps } from '../../components/Steps';
import { shortDate } from '../../features/student/dates';
import { useRentalAction } from '../../features/student/rentals';

const steps = [
  ['Zeyna étudie votre demande', 'Vous êtes prévenu dès qu’elle est traitée.'],
  ['Avis du bailleur', 'Zeyna recueille l’avis du bailleur.'],
  [
    'Réponse de Zeyna',
    'Vous recevez la décision et, si elle est favorable, les instructions de paiement.',
  ],
] as const;

type Sent = { id: string; reference: string; titre: string; date: string };

function Confirmation({ sent }: { sent: Sent }) {
  const action = useRentalAction(sent.id);
  const summary = [
    ['Référence', `n° ${sent.reference}`],
    ['Logement', sent.titre],
    ['Date d’entrée souhaitée', shortDate(sent.date)],
  ];

  return (
    <div className="mx-auto max-w-[850px] lg:pt-8">
      <p className="text-xs font-semibold text-neutral">DEMANDE DE LOCATION</p>
      <h1 className="mt-3 font-serif text-3xl lg:text-[46px] lg:leading-tight">
        {action.isSuccess ? 'Votre demande est annulée.' : 'Votre demande de location est envoyée.'}
      </h1>
      <p className="mt-3 text-[13px] text-ink-muted">
        Zeyna étudie votre dossier et vous tient informé à chaque étape.
      </p>
      <dl className="mt-6 divide-y divide-line rounded-lg border border-line px-5 py-2">
        {summary.map(([name, value]) => (
          <div key={name} className="py-3 md:flex md:justify-between md:gap-6">
            <dt className="text-xs text-ink-muted">{name}</dt>
            <dd className="text-sm md:text-right">{value}</dd>
          </div>
        ))}
      </dl>
      <section className="mt-6 rounded-lg border border-line bg-subtle p-5">
        <h2 className="font-serif text-xl">Prochaines étapes</h2>
        <Steps items={steps} />
      </section>
      <div className="mt-6 flex flex-col gap-3 text-[13px] font-semibold md:flex-row">
        <Link to="/mon-espace/demandes" className="rounded-md bg-brand px-5 py-3.5 text-center text-white">
          Voir mes demandes
        </Link>
        {!action.isSuccess && (
          <button
            type="button"
            disabled={action.isPending}
            onClick={() => action.mutate({ kind: 'cancel' })}
            className="rounded-md border border-line px-5 py-3.5"
          >
            Annuler ma demande
          </button>
        )}
      </div>
      {action.isError && (
        <p role="alert" className="mt-3 text-xs text-error">
          {action.error.message}
        </p>
      )}
    </div>
  );
}

export function RentalSentPage() {
  const sent = useLocation().state as Sent | null;
  if (!sent) return <Navigate to="/mon-espace/demandes" replace />;
  return <Confirmation sent={sent} />;
}
