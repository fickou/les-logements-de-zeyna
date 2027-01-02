import { Link, Navigate, useLocation } from 'react-router';

import { Steps } from '../../components/Steps';

const steps = [
  ['Zeyna étudie votre demande', 'Vous êtes prévenu dès qu’elle est traitée.'],
  ['Organisation en cours', 'Zeyna prépare des créneaux de visite.'],
  ['Vous confirmez un créneau', 'Choisissez celui qui vous convient.'],
] as const;

type Sent = { reference: string; titre: string; message: string };

export function VisitSentPage() {
  const sent = useLocation().state as Sent | null;
  if (!sent) return <Navigate to="/logements" replace />;

  const summary = [
    ['Référence', `n° ${sent.reference}`],
    ['Logement', sent.titre],
    ['Votre message', sent.message],
  ].filter(([, value]) => value);

  return (
    <div className="mx-auto max-w-[850px] lg:pt-10">
      <p className="text-xs font-semibold text-neutral">DEMANDE ENVOYÉE</p>
      <h1 className="mt-3 font-serif text-3xl lg:text-[46px] lg:leading-tight">Votre demande est bien envoyée.</h1>
      <p className="mt-3 text-[13px] text-ink-muted">
        Zeyna étudie votre demande. Vous recevez ensuite des créneaux de visite.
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
      <div className="mt-6 flex flex-col gap-3 text-center text-[13px] font-semibold md:flex-row">
        <Link
          to="/inscription"
          state={{ reference: sent.reference, titre: sent.titre }}
          className="rounded-md bg-brand px-5 py-3.5 text-white"
        >
          Créer mon compte pour suivre ma demande
        </Link>
        <Link to="/logements" className="rounded-md border border-line px-5 py-3.5">
          Voir d’autres logements
        </Link>
      </div>
      <p className="mt-3 text-xs text-ink-muted">
        Facultatif. Zeyna vous contacte par téléphone ou WhatsApp dans tous les cas.
      </p>
      <Link to="/connexion" className="mt-3 inline-block text-xs font-semibold underline">
        J’ai déjà un compte
      </Link>
    </div>
  );
}
