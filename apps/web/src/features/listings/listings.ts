import type * as Contracts from '@zeyna/contracts';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../api/client';

export type ListingPage =
  Contracts.Public.paths['/public/annonces']['get']['responses'][200]['content']['application/json'];
export type Listing = ListingPage['items'][number];

export type ListingQuery = NonNullable<
  Contracts.Public.paths['/public/annonces']['get']['parameters']['query']
>;

export function useListings(query: ListingQuery) {
  return useQuery({
    queryKey: ['public', 'annonces', query],
    queryFn: async () => {
      const { data, error } = await api.public.GET('/public/annonces', { params: { query } });
      if (error || !data) throw new Error('Annonces indisponibles');
      return data;
    },
  });
}

const amount = new Intl.NumberFormat('fr-FR');

/** Les montants arrivent du contrat sous forme de chaînes de chiffres. */
export const formatFcfa = (value: string) => `${amount.format(BigInt(value))} FCFA`;
