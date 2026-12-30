import type * as Contracts from '@zeyna/contracts';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../api/client';

export type RentalRequest =
  Contracts.Rental.paths['/demandes-location']['post']['requestBody']['content']['application/json'];
export type RentalList =
  Contracts.Student.paths['/etudiant/demandes-location']['get']['responses'][200]['content']['application/json'];
export type RentalApplication = RentalList['items'][number];

const key = ['student', 'demandes-location'];

export function useRentalApplications() {
  return useQuery({
    queryKey: key,
    queryFn: async () => {
      const { data } = await api.student.GET('/etudiant/demandes-location');
      if (!data) throw new Error('Demandes indisponibles');
      return data;
    },
  });
}

export function useSubmitRentalRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body: RentalRequest) => {
      const { data, response } = await api.rental.POST('/demandes-location', { body });
      if (!data) {
        throw new Error(
          response.status === 409
            ? 'Vous avez déjà une demande en cours pour ce logement, ou il n’est plus disponible.'
            : 'Votre demande n’a pas été envoyée. Veuillez réessayer.',
        );
      }
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: key }),
  });
}

export function useRentalAction(demandeLocationId: string) {
  const queryClient = useQueryClient();
  const params = { path: { demandeLocationId } };
  return useMutation({
    mutationFn: async (action: { kind: 'cancel' } | { kind: 'complete'; message: string }) => {
      const { response } =
        action.kind === 'cancel'
          ? await api.student.POST('/etudiant/demandes-location/{demandeLocationId}/annulation', {
              params,
            })
          : await api.student.POST('/etudiant/demandes-location/{demandeLocationId}/complement', {
              params,
              body: { message: action.message },
            });
      if (!response.ok) throw new Error('L’opération a échoué. Veuillez réessayer.');
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: key }),
  });
}
