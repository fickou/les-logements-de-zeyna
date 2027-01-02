import { useState } from 'react';
import { Link } from 'react-router';
import { Failure } from '../../components/Failure';
import { formatFcfa } from '../../features/listings/listings';
import { type Rental, useDownloadContract, useRental } from '../../features/student/location';
import { DeductionAnswer } from './DeductionAnswer';
import { PaymentDeclaration } from './PaymentDeclaration';

const card = 'rounded-lg border border-line bg-subtle p-5';
const zone = { timeZone: 'UTC' } as const;
const fullDate = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', ...zone });
const dayMonth = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', ...zone });
const monthYear = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric', ...zone });
const format = (formatter: Intl.DateTimeFormat, date: string) => formatter.format(new Date(date));

function NextRent({ due }: { due: NonNullable<Rental['prochaineEcheance']> }) {
  const [declaring, setDeclaring] = useState(false);
  const toOwner = due.beneficiaire === 'BAILLEUR';
  const month = format(monthYear, due.periode);
  const canDeclare = toOwner && (due.statut === 'A_VENIR' || due.statut === 'EN_RETARD');

  return (
    <section className={card}>
      <h2 className="text-lg font-semibold">Prochain loyer</h2>
      <p className="mt-2 font-serif text-2xl">{formatFcfa(due.montant)}</p>
      <p className="mt-2 text-[13px] first-letter:uppercase">
        {month}, à payer {toOwner ? 'au bailleur.' : 'à Zeyna. Zeyna vous remettra un reçu.'}
      </p>
      {due.statut === 'EN_RETARD' && (
        <p className="mt-2 text-xs font-semibold text-error">Ce loyer est en retard.</p>
      )}
      {due.statut === 'A_CONFIRMER' && (
        <p className="mt-2 text-xs font-semibold">Paiement déclaré, en attente de confirmation.</p>
      )}
      {canDeclare && !declaring && (
        <button
          type="button"
          onClick={() => setDeclaring(true)}
          className="mt-3 min-h-11 rounded-md bg-brand px-6 text-[13px] font-semibold text-white"
        >
          Déclarer mon paiement
        </button>
      )}
      {declaring && <PaymentDeclaration echeanceId={due.echeanceId} />}
    </section>
  );
}

function Contract() {
  const download = useDownloadContract();
  return (
    <section className={card}>
      <h2 className="text-lg font-semibold">Mon contrat avec Zeyna</h2>
      <p className="mt-2 text-[13px]">Contrat étudiant · PDF</p>
      <button
        type="button"
        disabled={download.isPending}
        onClick={() => download.mutate()}
        className="mt-3 min-h-11 rounded-md border border-line bg-white px-6 text-[13px] font-semibold"
      >
        Télécharger le contrat
      </button>
      {download.isError && (
        <p role="alert" className="mt-2 text-xs text-error">
          {download.error.message}
        </p>
      )}
    </section>
  );
}

function Current({ rental }: { rental: Rental }) {
  return (
    <>
      <p className="mt-3 text-[13px]">
        {rental.logement} · depuis le {format(fullDate, rental.dateDebut)} · n° {rental.reference}
      </p>
      <div className="mt-4 flex flex-col gap-4">
        <div className="grid items-start gap-3 md:grid-cols-2">
          {rental.prochaineEcheance && <NextRent due={rental.prochaineEcheance} />}
          <section className={card}>
            <h2 className="text-lg font-semibold">Caution</h2>
            <p className="mt-2 font-serif text-2xl">{formatFcfa(rental.caution.montant)}</p>
            <p className="mt-2 text-[13px]">
              {rental.caution.dateReception
                ? `Reçue par Zeyna le ${format(dayMonth, rental.caution.dateReception)}. `
                : 'En attente de réception. '}
              Restituée à votre sortie, après l’état des lieux.
            </p>
          </section>
        </div>
        {rental.retenue && <DeductionAnswer deduction={rental.retenue} />}
        {rental.contratDisponible && <Contract />}
        <section className={card}>
          <h2 className="text-lg font-semibold">Historique</h2>
          <ul className="mt-2 space-y-2 text-[13px]">
            {rental.historique.map((event) => (
              <li key={`${event.date}-${event.libelle}`}>
                {format(dayMonth, event.date)} · {event.libelle}
              </li>
            ))}
          </ul>
        </section>
        <Link to="/contact" className="self-start text-[13px] underline">
          Signaler un problème dans le logement
        </Link>
      </div>
    </>
  );
}

export function RentalPage() {
  const { data, isPending, refetch } = useRental();

  if (isPending) return <p role="status">Chargement de votre location…</p>;
  if (!data) return <Failure message="Votre location n’a pas pu être chargée." retry={refetch} />;

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-serif text-3xl lg:text-[42px]">Ma location</h1>
      {data.location ? (
        <Current rental={data.location} />
      ) : (
        <div className="mt-5 rounded-lg border border-line bg-subtle p-8 text-center">
          <p className="text-sm">
            Vous n’avez pas encore de location. Elle apparaîtra ici dès que votre demande sera
            acceptée.
          </p>
          <Link to="/logements" className="mt-3 inline-block text-[13px] font-semibold underline">
            Voir les logements
          </Link>
        </div>
      )}
    </div>
  );
}
