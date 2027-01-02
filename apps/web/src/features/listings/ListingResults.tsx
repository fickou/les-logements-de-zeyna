import type { UseQueryResult } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { ListingCard } from './ListingCard';
import type { ListingPage } from './listings';

const grid = 'mt-6 grid gap-6 md:grid-cols-3 md:gap-4 lg:gap-[85px]';

export function ListingResults({
  query,
  empty,
}: {
  query: UseQueryResult<ListingPage>;
  empty: ReactNode;
}) {
  const { data, isPending, isError, refetch } = query;

  if (isPending) {
    return (
      <div role="status" className={grid}>
        <span className="sr-only">Chargement des logements…</span>
        {['a', 'b', 'c'].map((key) => (
          <div key={key} className="aspect-[370/260] animate-pulse rounded-[14px] bg-chip" />
        ))}
      </div>
    );
  }
  if (isError) {
    return (
      <div role="alert" className="mt-6 rounded-lg border border-line bg-subtle p-8 text-center">
        <p className="font-serif text-xl">Les logements n’ont pas pu être chargés</p>
        <p className="mt-2 text-[13px] text-ink-muted">
          Vérifiez votre connexion, puis réessayez.
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-4 min-h-11 rounded-md bg-brand px-6 text-[13px] font-semibold text-white"
        >
          Réessayer
        </button>
      </div>
    );
  }
  if (data.items.length === 0) {
    return empty;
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
