import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Failure } from '../../components/Failure';
import { VisitBadge } from '../../components/StatusBadge';
import { shortDate, slotLabel } from '../../features/student/dates';
import { visitStatus } from '../../features/student/status';
import { useVisit, type VisitDetail } from '../../features/student/visits';
import { ReviewForm } from './ReviewForm';
import { VisitActions } from './VisitActions';

const panel = 'rounded-lg border border-line bg-subtle p-5';
const slotBox =
  'flex items-center gap-3 rounded-md border border-line bg-white p-3 text-[13px] font-medium';

function Detail({ visit }: { visit: VisitDetail }) {
  const proposed = visit.creneaux.filter((slot) => slot.etat !== 'CADUC');
  const choosing = visit.statut === 'ATTENTE_ETUDIANT';
  const [slot, setSlot] = useState(
    () => proposed.find((item) => item.estSelectionnable)?.creneauId,
  );
  const messages = visit.echanges.filter((item) => item.sens === 'ZEYNA_VERS_ETUDIANT');

  return (
    <div className="mx-auto max-w-5xl">
      <nav aria-label="Fil d’Ariane" className="text-xs text-ink-muted">
        <Link to="/mon-espace/demandes" className="underline">
          Mes demandes
        </Link>{' '}
        / Demande n° {visit.referenceDemande}
      </nav>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="font-serif text-2xl lg:text-4xl">Demande n° {visit.referenceDemande}</h1>
        <VisitBadge status={visit.statut} />
      </div>
      <p className="mt-2 text-xs text-ink-muted">Envoyée le {shortDate(visit.dateSoumission)}</p>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex flex-col gap-4">
          <section className="flex gap-4 rounded-lg border border-line p-4">
            {visit.annonce.photoPrincipaleHref && (
              <img
                src={visit.annonce.photoPrincipaleHref}
                alt=""
                className="h-24 w-32 rounded-md bg-neutral-bg object-cover"
              />
            )}
            <div>
              <p className="text-xs text-ink-muted">LOGEMENT CONCERNÉ</p>
              <h2 className="mt-1 font-semibold">{visit.annonce.titre}</h2>
              <p className="text-xs text-ink-muted">{visit.annonce.quartier} · Saint-Louis</p>
              <Link
                to={`/logements/${visit.annonce.annonceId}`}
                className="mt-2 inline-block text-xs font-semibold underline"
              >
                Voir l’annonce
              </Link>
            </div>
          </section>
          {visit.messageInitial && (
            <section className={panel}>
              <h2 className="font-serif text-xl">Votre message</h2>
              <p className="mt-2 text-[13px]">« {visit.messageInitial} »</p>
            </section>
          )}
          <section className={panel}>
            <h2 className="font-serif text-xl">Message de Zeyna</h2>
            {messages.length > 0 ? (
              messages.map((item) => (
                <p key={item.dateEchange} className="mt-2 text-[13px]">
                  {item.contenu}
                </p>
              ))
            ) : (
              <p className="mt-2 text-[13px]">{visitStatus[visit.statut].note}</p>
            )}
            {proposed.length > 0 && (
              <fieldset className="mt-3 flex flex-col gap-2">
                <legend className="sr-only">Créneaux de visite</legend>
                {proposed.map((item) => {
                  const when = slotLabel(item.debut, item.fin);
                  // Un libellé n’existe que s’il y a un bouton à cocher.
                  return choosing && item.estSelectionnable ? (
                    <label
                      key={item.creneauId}
                      className={`${slotBox} has-checked:border-2 has-checked:border-brand`}
                    >
                      <input
                        type="radio"
                        name="creneau"
                        checked={slot === item.creneauId}
                        onChange={() => setSlot(item.creneauId)}
                      />
                      {when}
                    </label>
                  ) : (
                    <p key={item.creneauId} className={slotBox}>
                      {when}
                    </p>
                  );
                })}
              </fieldset>
            )}
          </section>
        </div>

        <aside className="flex flex-col gap-4">
          <VisitActions visit={visit} slot={slot} />
          {visit.statut === 'EFFECTUEE' && <ReviewForm visit={visit} />}
          <section className={panel}>
            <h2 className="font-serif text-xl">Suivi de la demande</h2>
            <ol className="mt-3 space-y-3">
              {visit.historique.map((event) => (
                <li key={`${event.date}-${event.libelle}`} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs text-white"
                  >
                    ✓
                  </span>
                  <span className="text-xs">
                    <strong className="block">{event.libelle}</strong>
                    <span className="text-ink-muted">{shortDate(event.date)}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </aside>
      </div>
    </div>
  );
}

export function VisitPage() {
  const { demandeVisiteId = '' } = useParams();
  const { data, isPending, refetch } = useVisit(demandeVisiteId);

  if (isPending) return <p role="status">Chargement de la demande…</p>;
  if (!data) {
    return <Failure message="Cette demande n’a pas pu être chargée." retry={refetch} />;
  }
  return <Detail key={`${data.demandeVisiteId}-${data.statut}`} visit={data} />;
}
