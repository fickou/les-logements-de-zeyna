import type * as Contracts from '@zeyna/contracts';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../api/client';

type Paths = Contracts.Student.paths;
export type RentalView =
  Paths['/etudiant/location']['get']['responses'][200]['content']['application/json'];
export type Rental = NonNullable<RentalView['location']>;
export type Declaration =
  Paths['/etudiant/echeances/{echeanceId}/declaration-paiement']['post']['requestBody']['content']['application/json'];

const key = ['student', 'location'];
const failed = 'L’opération a échoué. Veuillez réessayer.';

export function useRental() {
  return useQuery({
    queryKey: key,
    queryFn: async () => {
      const { data } = await api.student.GET('/etudiant/location');
      if (!data) throw new Error('Location indisponible');
      return data;
    },
  });
}

export function useDeclarePayment(echeanceId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body: Declaration) => {
      const { response } = await api.student.POST(
        '/etudiant/echeances/{echeanceId}/declaration-paiement',
        { params: { path: { echeanceId } }, body },
      );
      if (!response.ok) throw new Error(failed);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: key }),
  });
}

export function useAnswerDeduction(retenueId: string) {
  return useMutation({
    mutationFn: async (reponse: string) => {
      const { response } = await api.student.POST('/etudiant/retenues/{retenueId}/reponse', {
        params: { path: { retenueId } },
        body: { reponse },
      });
      if (!response.ok) throw new Error(failed);
    },
  });
}

export function useDownloadContract() {
  return useMutation({
    mutationFn: async () => {
      const { data, response } = await api.student.GET('/etudiant/location/contrat', {
        parseAs: 'blob',
      });
      if (!response.ok || !data) throw new Error('Le contrat n’a pas pu être téléchargé.');
      const url = URL.createObjectURL(data as Blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'contrat-zeyna.pdf';
      link.click();
      URL.revokeObjectURL(url);
    },
  });
}
