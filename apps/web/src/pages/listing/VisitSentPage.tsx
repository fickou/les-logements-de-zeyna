import { Link, Navigate, useLocation } from 'react-router';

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
    ['Référence', sent.reference],
    ['Logement', sent.titre],
    ['Votre message', sent.message],
  ].filter(([, value]) => value);

  return (
    <div className="mx-auto max-w-2xl">
      <p className="text-xs font-semibold text-neutral">DEMANDE ENVOYÉE</p>
      <h1 className="mt-3 font-serif text-3xl">Votre demande est bien envoyée.</h1>
      <p className="mt-3 text-[13px] text-ink-muted">
        Zeyna étudie votre demande. Vous recevez ensuite des créneaux de visite.
      </p>
      <dl className="mt-6 divide-y divide-line rounded-md border border-line px-4">
        {summary.map(([name, value]) => (
          <div key={name} className="py-3">
            <dt className="text-xs text-ink-muted">{name}</dt>
            <dd className="text-[13px]">{value}</dd>
          </div>
        ))}
      </dl>
      <section className="mt-6 rounded-md border border-line bg-sand p-4">
        <h2 className="font-serif text-xl">Prochaines étapes</h2>
        <ol className="mt-3 list-decimal space-y-3 pl-5 text-[13px]">
          {steps.map(([title, text]) => (
            <li key={title}>
              <strong className="block">{title}</strong>
              {text}
            </li>
          ))}
        </ol>
      </section>
      <div className="mt-6 flex flex-col gap-3 text-center text-[13px] font-semibold md:flex-row">
        <Link to="/connexion" className="rounded-md bg-brand px-5 py-3.5 text-white">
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
