import { Link, useSearchParams } from 'react-router';
import { ListingResults } from '../../features/listings/ListingResults';
import { useListings } from '../../features/listings/listings';
import { FilterForm } from './FilterForm';
import { readFilters } from './filters';

const pageButton =
  'min-h-11 rounded-md border border-line px-5 text-[13px] font-semibold disabled:opacity-40';

export function ListingsPage() {
  const [params, setParams] = useSearchParams();
  const filters = readFilters(params);
  const query = useListings(filters);
  const page = filters.page ?? 1;
  const totalPages = query.data?.pagination.totalPages ?? 1;
  const total = query.data?.pagination.totalItems;
  const count =
    total === undefined
      ? query.isPending
        ? 'Chargement des logements…'
        : 'Logements'
      : `${total} ${total > 1 ? 'logements' : 'logement'}`;

  function goTo(next: number) {
    const updated = new URLSearchParams(params);
    updated.set('page', String(next));
    setParams(updated);
  }

  return (
    <>
      <div className="lg:pt-8">
        <h1 className="font-serif text-[28px] leading-tight lg:text-4xl">
          Trouvez votre prochain logement.
        </h1>
        <p className="mt-3 max-w-3xl text-[13px] text-ink-secondary lg:text-[15px]">
          Explorez les annonces disponibles et filtrez selon votre quartier, votre budget et le
          type de logement recherché.
        </p>
      </div>

      {/* La clé remet les champs à jour quand l’adresse change. */}
      <FilterForm key={params.toString()} filters={filters} onApply={setParams} />

      <section aria-labelledby="resultats" className="mt-8">
        <div className="flex items-center justify-between gap-4">
          <h2 id="resultats" className="text-lg font-semibold lg:text-xl">
            {count}
          </h2>
          {/* Le contrat ne propose qu’un seul ordre : aucun choix à offrir. */}
          <p className="text-xs">Tri : pertinence</p>
        </div>
        <ListingResults
          query={query}
          empty={
            <div className="mt-6 rounded-lg border border-line bg-subtle p-8 text-center">
              <p className="font-serif text-xl">Aucun logement ne correspond</p>
              <p className="mt-2 text-[13px] text-ink-muted">
                Augmentez le budget ou choisissez un autre quartier.
              </p>
              <Link to="/logements" className="mt-4 inline-block text-[13px] font-semibold underline">
                Effacer les filtres
              </Link>
            </div>
          }
        />
        {totalPages > 1 && (
          <nav aria-label="Pages" className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => goTo(page - 1)}
              className={pageButton}
            >
              Précédent
            </button>
            <p className="text-xs">
              Page {page} sur {totalPages}
            </p>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => goTo(page + 1)}
              className={pageButton}
            >
              Suivant
            </button>
          </nav>
        )}
      </section>
    </>
  );
}
