import { Link, useParams } from 'react-router';
import { VerifiedBadge } from '../../components/VerifiedBadge';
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
    <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-[minmax(0,790fr)_minmax(0,380fr)] lg:grid-rows-[180px_180px] lg:gap-x-[7.6%] lg:gap-y-5">
      {photos.slice(0, 3).map((photo, index) => (
        <li
          key={photo.photoId}
          className={index === 0 ? 'col-span-2 lg:col-span-1 lg:row-span-2' : undefined}
        >
          <img
            src={photo.href}
            alt={`${listing.titre}, vue ${index + 1}`}
            loading={index === 0 ? 'eager' : 'lazy'}
            className={`w-full rounded-lg bg-neutral-bg object-cover lg:h-full ${
              index === 0 ? 'aspect-[346/210]' : 'aspect-[168/96]'
            }`}
          />
        </li>
      ))}
    </ul>
  );
}

const heading = 'text-lg font-semibold lg:text-xl';

function Detail({ listing }: { listing: ListingDetail }) {
  const list = features(listing);
  const rent = formatFcfa(listing.loyerMensuelAffiche);
  const place = `${listing.quartier} · Saint-Louis`;
  const facts = [
    ['Disponibilité', `À partir du ${day.format(new Date(listing.disponibleAPartirDu))}`],
    ['Caution', formatFcfa(listing.cautionTotaleAffichee)],
    ['Charges', listing.charges],
    ['Durée minimale', listing.dureeMinimaleMois && `${listing.dureeMinimaleMois} mois`],
  ].filter(([, value]) => value);

  return (
    <>
      <nav aria-label="Fil d’Ariane" className="text-xs text-ink-muted">
        <Link to="/">Accueil</Link> / <Link to="/logements">Logements</Link> / Détail du logement
      </nav>
      <h1 className="mt-5 lg:mt-10 font-serif text-2xl lg:text-[34px]">{listing.titre}</h1>
      <p className="mt-2 text-[13px] text-ink-muted">
        {place} · {listing.adresseRepere}
      </p>
      <div className="mt-3 flex">
        <VerifiedBadge label="Annonce vérifiée par Zeyna" />
      </div>

      <div className="mt-4 lg:mt-12">
        <Gallery listing={listing} />
      </div>
      <p className="mt-5 font-serif text-2xl lg:hidden">{rent} / mois</p>

      <div className="mt-6 grid items-start gap-6 lg:mt-12 lg:grid-cols-[minmax(0,790fr)_minmax(0,380fr)] lg:gap-[7.6%]">
        <div className="flex flex-col gap-5">
          <dl className="grid grid-cols-2 gap-2.5 md:gap-3">
            {facts.map(([name, value]) => (
              <div key={name as string} className="rounded-md border border-line bg-sand p-3.5">
                <dt className="text-xs font-semibold uppercase text-ink-muted">{name}</dt>
                <dd className="mt-1 text-[13px]">{value}</dd>
              </div>
            ))}
          </dl>
          <section>
            <h2 className="font-serif text-xl lg:text-2xl">À propos de ce logement</h2>
            <p className="mt-3 text-[13px] lg:text-sm">{listing.description}</p>
          </section>
          {list.length > 0 && (
            <section>
              <h2 className={heading}>Caractéristiques</h2>
              <ul className="mt-3 text-[13px]">
                {list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}
          <section>
            <h2 className={heading}>Localisation</h2>
            <p className="mt-3 flex h-28 items-center justify-center rounded-md border border-line bg-sand text-xs font-semibold text-ink-muted">
              {place}
            </p>
          </section>
          <section>
            <h2 className={heading}>À proximité de l’UGB</h2>
            {/* Le contrat ne fournit que la distance au campus. */}
            <dl className="mt-3 text-[13px]">
              <div className="flex justify-between border-b border-line py-2.5">
                <dt className="text-ink-muted">Campus de l’UGB</dt>
                <dd className="font-semibold">{listing.distanceUgb} km</dd>
              </div>
            </dl>
          </section>
        </div>

        <aside id="visite" className="scroll-mt-4 rounded-lg border border-line bg-sand p-[18px]">
          <div className="mb-4 hidden lg:block">
            <p className="text-xs font-semibold text-ink-muted">Loyer mensuel</p>
            <p className="mt-2 font-serif text-[26px]">{rent}</p>
            <p className="mt-2 text-xs text-ink-muted">par mois</p>
          </div>
          <VisitForm annonceId={listing.annonceId} titre={listing.titre} />
          <Link
            to={`/logements/${listing.annonceId}/location`}
            className="mt-3 inline-block text-sm font-semibold underline"
          >
            Déjà décidé ? Demander ce logement en location
          </Link>
        </aside>
      </div>

      {/* Barre fixe sur mobile : le formulaire reste à une touche. */}
      <div className="sticky bottom-0 -mx-[22px] mt-6 flex items-center justify-between gap-3 border-t border-line bg-white px-[22px] py-3 md:hidden">
        <p className="font-serif text-lg">{rent} / mois</p>
        <a
          href="#visite"
          className="rounded-md bg-brand px-5 py-3 text-[13px] font-semibold text-white"
        >
          Demander une visite
        </a>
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
