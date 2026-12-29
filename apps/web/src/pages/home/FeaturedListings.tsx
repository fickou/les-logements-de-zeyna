import { Link } from 'react-router';
import { ListingResults } from '../../features/listings/ListingResults';
import { useListings } from '../../features/listings/listings';

function Results() {
  const query = useListings({ pageSize: 3 });
  return <ListingResults query={query} empty={<p className="mt-6 text-ink-muted">Aucun logement n’est disponible pour le moment.</p>} />;
}

export function FeaturedListings() {
  return (
    <section aria-labelledby="a-decouvrir" className="py-9">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="a-decouvrir" className="mt-2 font-serif text-2xl lg:text-[32px]">
            Des logements vérifiés sur place, près de l’UGB.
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
