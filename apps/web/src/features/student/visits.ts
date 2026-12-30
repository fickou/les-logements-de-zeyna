import type * as Contracts from '@zeyna/contracts';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../api/client';

type Paths = Contracts.Student.paths;
export type VisitList =
  Paths['/etudiant/demandes-visite']['get']['responses'][200]['content']['application/json'];
export type VisitSummary = VisitList['items'][number];
export type VisitDetail =
  Paths['/etudiant/demandes-visite/{demandeVisiteId}']['get']['responses'][200]['content']['application/json'];
export type VisitStatus = VisitSummary['statut'];
export type Review =
  Paths['/etudiant/demandes-visite/{demandeVisiteId}/avis']['post']['requestBody']['content']['application/json'];

export function useVisits() {
  return useQuery({
    queryKey: ['student', 'visites'],
    queryFn: async () => {
      const { data } = await api.student.GET('/etudiant/demandes-visite');
      if (!data) throw new Error('Demandes indisponibles');
      return data;
    },
  });
}

export function useVisit(demandeVisiteId: string) {
  return useQuery({
    queryKey: ['student', 'visites', demandeVisiteId],
    retry: false,
    queryFn: async () => {
      const { data } = await api.student.GET('/etudiant/demandes-visite/{demandeVisiteId}', {
        params: { path: { demandeVisiteId } },
      });
      if (!data) throw new Error('Demande indisponible');
      return data;
    },
  });
}

export type VisitAction =
  | { kind: 'confirm'; creneauId: string }
  | { kind: 'otherTime'; message: string }
  | { kind: 'cancel' }
  | { kind: 'askCancel'; message: string }
  | { kind: 'review'; review: Review };

export function useVisitAction(demandeVisiteId: string) {
  const queryClient = useQueryClient();
  const params = { path: { demandeVisiteId } };

  async function send(action: VisitAction) {
    switch (action.kind) {
      case 'confirm':
        return api.student.POST('/etudiant/demandes-visite/{demandeVisiteId}/choix-creneau', {
          params,
          body: { creneauId: action.creneauId },
        });
      case 'otherTime':
        return api.student.POST('/etudiant/demandes-visite/{demandeVisiteId}/autre-moment', {
          params,
          body: { message: action.message },
        });
      case 'cancel':
        return api.student.POST('/etudiant/demandes-visite/{demandeVisiteId}/annulation', { params });
      case 'askCancel':
        return api.student.POST('/etudiant/demandes-visite/{demandeVisiteId}/demande-annulation', {
          params,
          body: { message: action.message },
        });
      case 'review':
        return api.student.POST('/etudiant/demandes-visite/{demandeVisiteId}/avis', { params, body: action.review });
    }
  }

  return useMutation({
    mutationFn: async (action: VisitAction) => {
      const { response } = await send(action);
      if (!response.ok) {
        throw new Error(
          response.status === 409
            ? 'La demande a changé entre-temps. Rechargez la page.'
            : 'L’opération a échoué. Veuillez réessayer.',
        );
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['student', 'visites'] }),
  });
}
