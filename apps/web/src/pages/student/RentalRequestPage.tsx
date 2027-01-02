import { type FormEvent, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { Failure } from '../../components/Failure';
import { Field } from '../../components/form/Field';
import { SubmitArea } from '../../components/form/SubmitArea';
import { useSession } from '../../features/auth/auth';
import { type ListingDetail, ListingNotFound, useListing } from '../../features/listings/detail';
import { formatFcfa } from '../../features/listings/listings';
import { useSubmitRentalRequest } from '../../features/student/rentals';
import { focusFirstError, readForm } from '../../lib/validation';

const panel = 'rounded-lg border border-line bg-subtle p-5';

function Terms({ listing }: { listing: ListingDetail }) {
  return (
    <section className={panel}>
      <p className="font-serif text-2xl">{formatFcfa(listing.loyerMensuelAffiche)} par mois</p>
      <p className="mt-2 text-[13px]">Caution : {formatFcfa(listing.cautionTotaleAffichee)}</p>
      {listing.charges && <p className="text-[13px]">Charges : {listing.charges}</p>}
      {listing.dureeMinimaleMois && (
        <p className="text-[13px]">Durée minimale : {listing.dureeMinimaleMois} mois</p>
      )}
    </section>
  );
}

function RequestForm({ listing }: { listing: ListingDetail }) {
  const submitRequest = useSubmitRentalRequest();
  const navigate = useNavigate();
  const [errors, setErrors] = useState<{ dateEntreeSouhaitee?: string; message?: string }>({});
  const today = new Date().toISOString().slice(0, 10);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitRequest.isPending) return;
    const form = event.currentTarget;
    const value = readForm(form);
    const date = value('dateEntreeSouhaitee');
    const message = value('message');

    const found: typeof errors = {};
    if (!date || date < today) found.dateEntreeSouhaitee = 'Choisissez une date à venir.';
    if (message.length > 1000) found.message = '1 000 caractères au plus.';
    setErrors(found);
    if (focusFirstError(form, found)) return;

    submitRequest.mutate(
      {
        annonceId: listing.annonceId,
        dateEntreeSouhaitee: date,
        ...(message ? { message } : {}),
      },
      {
        onSuccess: (result) =>
          navigate('/mon-espace/demandes-location/envoyee', {
            state: {
              id: result.demandeLocationId,
              reference: result.referenceDossier,
              titre: listing.titre,
              date,
            },
          }),
      },
    );
  }

  return (
    <form noValidate onSubmit={submit} className={`flex flex-col gap-3 ${panel}`}>
      <Field
        name="dateEntreeSouhaitee"
        type="date"
        label="Date d’entrée souhaitée"
        error={errors.dateEntreeSouhaitee}
      />
      <Field
        name="message"
        type="area"
        label="Message (facultatif)"
        placeholder="Précisez votre demande"
        error={errors.message}
      />
      <SubmitArea
        label="Envoyer ma demande"
        pending={submitRequest.isPending}
        failure={submitRequest.error?.message}
      />
    </form>
  );
}

export function RentalRequestPage() {
  const { annonceId = '' } = useParams();
  const listing = useListing(annonceId);
  const session = useSession();
  const next = `/logements/${annonceId}/location`;

  if (listing.isPending || session.isPending) return <p role="status">Chargement…</p>;
  if (!listing.data) {
    if (listing.error instanceof ListingNotFound) {
      return <h1 className="font-serif text-2xl">Ce logement n’est plus disponible.</h1>;
    }
    return <Failure message="La page n’a pas pu être chargée." retry={listing.refetch} />;
  }

  const account = !session.data;
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-serif text-3xl">
        {account
          ? 'Créez un compte pour demander ce logement'
          : 'Demander ce logement en location'}
      </h1>
      <p className="mt-3 text-[13px] text-ink-muted">
        {account
          ? 'Il vous servira à suivre votre demande, puis vos loyers et votre caution.'
          : `${listing.data.titre} · cette demande est distincte d’une visite`}
      </p>
      <div className="mt-5 flex flex-col gap-4">
        <Terms listing={listing.data} />
        {account && (
          <>
            <div className="flex flex-col gap-3 text-center text-[13px] font-semibold md:flex-row">
              <Link to="/inscription" state={{ next }} className="rounded-md bg-brand px-6 py-3.5 text-white">
                Créer mon compte
              </Link>
              <Link to="/connexion" state={{ next }} className="rounded-md border border-line px-6 py-3.5">
                J’ai déjà un compte
              </Link>
            </div>
            <p className="text-xs text-ink-muted">Vous reviendrez ensuite à cette demande.</p>
          </>
        )}
        {session.data?.profilActif === 'ETUDIANT' && (
          <>
            <RequestForm listing={listing.data} />
            <section className={panel}>
              <h2 className="font-serif text-xl">Ensuite</h2>
              <ol className="mt-2 list-decimal pl-5 text-[13px]">
                <li>Zeyna étudie votre demande.</li>
                <li>Zeyna recueille l’avis du bailleur.</li>
                <li>
                  Vous recevez la réponse et, si elle est favorable, les instructions de paiement.
                </li>
              </ol>
            </section>
          </>
        )}
        {session.data && session.data.profilActif !== 'ETUDIANT' && (
          <p role="alert" className={panel}>
            La demande de location est réservée aux comptes étudiants.
          </p>
        )}
      </div>
    </div>
  );
}
