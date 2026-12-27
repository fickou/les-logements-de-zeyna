import type * as Contracts from '@zeyna/contracts';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../api/client';

export type ListingDetail =
  Contracts.Public.paths['/public/annonces/{annonceId}']['get']['responses'][200]['content']['application/json'];

export class ListingNotFound extends Error {}

export function useListing(annonceId: string) {
  return useQuery({
    queryKey: ['public', 'annonces', annonceId],
    // Une annonce introuvable le reste : inutile de réessayer.
    retry: (count, error) => !(error instanceof ListingNotFound) && count < 2,
    queryFn: async () => {
      const { data, response } = await api.public.GET('/public/annonces/{annonceId}', {
        params: { path: { annonceId } },
      });
      if (response.status === 404 || response.status === 400) throw new ListingNotFound();
      if (!data) throw new Error('Annonce indisponible');
      return data;
    },
  });
}
