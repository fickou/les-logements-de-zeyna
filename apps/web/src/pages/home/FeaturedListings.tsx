import { Link } from 'react-router';
import { ListingCard } from '../../features/listings/ListingCard';
import { useFeaturedListings } from '../../features/listings/listings';

const grid = 'mt-6 grid gap-4 md:grid-cols-3 lg:gap-20';

function Results() {
  const { data, isPending, isError, refetch } = useFeaturedListings();

  if (isPending) {
    return (
      <div role="status" className={grid}>
        <span className="sr-only">Chargement des logements…</span>
        {['a', 'b', 'c'].map((key) => (
          <div key={key} className="h-72 animate-pulse rounded-md bg-neutral-bg" />
        ))}
      </div>
    );
  }
  if (isError) {
    return (
      <div role="alert" className="mt-6 rounded-md bg-error-bg p-4 text-error">
        <p>Impossible d’afficher les logements pour le moment.</p>
        <button type="button" onClick={() => refetch()} className="mt-2 font-semibold underline">
          Réessayer
        </button>
      </div>
    );
  }
  if (data.items.length === 0) {
    return <p className="mt-6 text-ink-muted">Aucun logement n’est disponible pour le moment.</p>;
  }
  return (
    <ul className={grid}>
      {data.items.map((listing) => (
        <li key={listing.annonceId}>
          <ListingCard listing={listing} />
        </li>
      ))}
    </ul>
  );
}

export function FeaturedListings() {
  return (
    <section aria-labelledby="a-decouvrir" className="py-9">
      <p className="text-xs font-semibold text-neutral">À DÉCOUVRIR</p>
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="a-decouvrir" className="mt-2 font-serif text-2xl lg:text-[32px]">
            Des logements pour votre quotidien.
          </h2>
          <p className="mt-2 text-[13px] text-ink-muted">
            Découvrez des chambres, studios et appartements à Saint-Louis.
          </p>
        </div>
        <Link to="/logements" className="text-xs font-semibold">
          Voir tous les logements <span aria-hidden="true">→</span>
        </Link>
      </div>
      <Results />
    </section>
  );
}
