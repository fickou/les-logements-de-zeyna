import { Link, useParams } from 'react-router';
import { ListingNotFound, useListing, type ListingDetail } from '../../features/listings/detail';
import { formatFcfa } from '../../features/listings/listings';
import { VisitForm } from './VisitForm';

const day = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' });

function features(listing: ListingDetail) {
  return Object.entries(listing.equipementsCaracteristiques ?? {}).flatMap(([name, value]) => {
    if (value === false || value === null) return [];
    return value === true ? [name] : [`${name} : ${String(value)}`];
  });
}

function Gallery({ listing }: { listing: ListingDetail }) {
  const photos = [...listing.photos].sort((a, b) => a.ordrePresentation - b.ordrePresentation);
  return (
    <ul className="grid grid-cols-2 gap-2.5">
      {photos.map((photo, index) => (
        <li key={photo.photoId} className={index === 0 ? 'col-span-2' : undefined}>
          <img
            src={photo.href}
            alt={`${listing.titre}, vue ${index + 1}`}
            loading={index === 0 ? 'eager' : 'lazy'}
            className="aspect-[370/220] w-full rounded-md bg-neutral-bg object-cover"
          />
        </li>
      ))}
    </ul>
  );
}

function Detail({ listing }: { listing: ListingDetail }) {
  const list = features(listing);
  const facts = [
    ['Disponibilité', `À partir du ${day.format(new Date(listing.disponibleAPartirDu))}`],
    ['Caution', formatFcfa(listing.cautionTotaleAffichee)],
    ['Charges', listing.charges],
    ['Durée minimale', listing.dureeMinimaleMois && `${listing.dureeMinimaleMois} mois`],
    ['Surface', `${listing.surface} m²`],
    ['Campus de l’UGB', `${listing.distanceUgb} km`],
  ].filter(([, value]) => value);

  return (
    <>
      <nav aria-label="Fil d’Ariane" className="text-xs text-ink-muted">
        <Link to="/">Accueil</Link> / <Link to="/logements">Logements</Link> / Détail
      </nav>
      <p className="mt-4 text-xs font-semibold text-neutral">FICHE LOGEMENT</p>
      <h1 className="mt-2 font-serif text-2xl lg:text-4xl">{listing.titre}</h1>
      <p className="mt-2 text-[13px] text-ink-muted">
        {listing.quartier} · Saint-Louis · {listing.adresseRepere}
      </p>
      <p className="mt-3 inline-block rounded-full bg-success-bg px-3 py-1.5 text-xs font-semibold text-success">
        Annonce vérifiée par Zeyna
      </p>

      <div className="mt-4 grid items-start gap-8 lg:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-6">
          <Gallery listing={listing} />
          <p className="font-serif text-2xl">{formatFcfa(listing.loyerMensuelAffiche)} / mois</p>
          <section>
            <h2 className="text-lg font-semibold">À propos de ce logement</h2>
            <p className="mt-2 text-[13px]">{listing.description}</p>
          </section>
          {list.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold">Caractéristiques</h2>
              <ul className="mt-2 text-[13px]">
                {list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}
          <section>
            <h2 className="text-lg font-semibold">Informations pratiques</h2>
            <dl className="mt-2 grid gap-3 md:grid-cols-2">
              {facts.map(([name, value]) => (
                <div key={name as string} className="rounded-md border border-line bg-sand p-3.5">
                  <dt className="text-xs font-semibold uppercase text-ink-muted">{name}</dt>
                  <dd className="mt-1 text-[13px]">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <aside className="flex flex-col gap-3">
          <VisitForm annonceId={listing.annonceId} titre={listing.titre} />
          <Link to={`/logements/${listing.annonceId}/location`} className="text-sm underline">
            Déjà décidé ? Demander ce logement en location
          </Link>
        </aside>
      </div>
    </>
  );
}

export function ListingPage() {
  const { annonceId = '' } = useParams();
  const { data, error, isPending, refetch } = useListing(annonceId);

  if (isPending) {
    return <p role="status">Chargement du logement…</p>;
  }
  if (error instanceof ListingNotFound) {
    return (
      <>
        <h1 className="font-serif text-2xl">Ce logement n’est plus disponible.</h1>
        <Link to="/logements" className="mt-4 inline-block font-semibold underline">
          Voir d’autres logements
        </Link>
      </>
    );
  }
  if (!data) {
    return (
      <div role="alert" className="rounded-md bg-error-bg p-4 text-error">
        <p>Impossible d’afficher ce logement pour le moment.</p>
        <button type="button" onClick={() => refetch()} className="mt-2 font-semibold underline">
          Réessayer
        </button>
      </div>
    );
  }
  // La clé vide le formulaire quand on change de logement.
  return <Detail key={data.annonceId} listing={data} />;
}
