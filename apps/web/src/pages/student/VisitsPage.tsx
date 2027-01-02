import { useState } from 'react';
import { Link } from 'react-router';
import { Failure } from '../../components/Failure';
import { VisitBadge } from '../../components/StatusBadge';
import { shortDate } from '../../features/student/dates';
import { isFinished, visitStatus } from '../../features/student/status';
import { useVisits, type VisitSummary } from '../../features/student/visits';
import { RentalApplications } from './RentalApplications';

const actions: Partial<Record<VisitSummary['statut'], string>> = {
  ATTENTE_ETUDIANT: 'Répondre',
  EFFECTUEE: 'Donner mon avis',
};

function VisitCard({ visit }: { visit: VisitSummary }) {
  const action = actions[visit.statut];
  return (
    <article className="flex flex-col gap-4 rounded-lg border border-line p-4 md:flex-row md:p-5">
      {visit.annonce.photoPrincipaleHref && (
        <img
          src={visit.annonce.photoPrincipaleHref}
          alt=""
          className="aspect-[240/170] w-full rounded-md bg-neutral-bg object-cover md:w-60"
        />
      )}
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h2 className="text-lg font-semibold">{visit.annonce.titre}</h2>
          <VisitBadge status={visit.statut} />
        </div>
        <p className="text-[13px] text-ink-muted">
          N° {visit.referenceDemande} · envoyée le {shortDate(visit.dateSoumission)}
        </p>
        {/* La liste du contrat ne porte pas le message de Zeyna : texte selon le statut. */}
        <p className="rounded-md bg-subtle p-3 text-[13px]">{visitStatus[visit.statut].note}</p>
        <Link
          to={`/mon-espace/demandes/${visit.demandeVisiteId}`}
          className={`mt-2 self-stretch rounded-md px-6 py-3 text-center text-[13px] font-semibold md:self-end ${
            action ? 'bg-brand text-white' : 'border border-line'
          }`}
        >
          {action ?? 'Voir la demande'}
          <span className="sr-only"> {visit.referenceDemande}</span>
        </Link>
      </div>
    </article>
  );
}

export function VisitsPage() {
  const { data, isPending, refetch } = useVisits();
  const [filter, setFilter] = useState<'all' | 'open' | 'done'>('all');

  if (isPending) return <p role="status">Chargement de vos demandes…</p>;
  if (!data) return <Failure message="Vos demandes n’ont pas pu être chargées." retry={refetch} />;

  const done = data.items.filter((visit) => isFinished(visit.statut));
  const open = data.items.filter((visit) => !isFinished(visit.statut));
  const tabs = [
    ['all', 'Toutes', data.items],
    ['open', 'En cours', open],
    ['done', 'Terminées', done],
  ] as const;
  const shown = tabs.find(([key]) => key === filter)?.[2] ?? data.items;

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-serif text-3xl lg:text-[42px]">Mes demandes</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {tabs.map(([key, label, items]) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className="rounded-full border border-line px-4 py-2 text-xs font-semibold aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white"
          >
            {label} ({items.length})
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <div className="mt-6 rounded-lg border border-line bg-subtle p-8 text-center">
          <p className="font-serif text-xl">Aucune demande ici.</p>
          <Link to="/logements" className="mt-3 inline-block text-[13px] font-semibold underline">
            Voir les logements
          </Link>
        </div>
      ) : (
        <ul className="mt-4 flex flex-col gap-3">
          {shown.map((visit) => (
            <li key={visit.demandeVisiteId}>
              <VisitCard visit={visit} />
            </li>
          ))}
        </ul>
      )}
      <RentalApplications />
    </div>
  );
}
