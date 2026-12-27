import type { UseQueryResult } from '@tanstack/react-query';
import { ListingCard } from './ListingCard';
import type { ListingPage } from './listings';

const grid = 'mt-6 grid gap-4 md:grid-cols-3 lg:gap-20';

export function ListingResults({
  query,
  empty,
}: {
  query: UseQueryResult<ListingPage>;
  empty: string;
}) {
  const { data, isPending, isError, refetch } = query;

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
    return <p className="mt-6 text-ink-muted">{empty}</p>;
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
