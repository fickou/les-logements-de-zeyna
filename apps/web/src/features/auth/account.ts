import type * as Contracts from '@zeyna/contracts';
import { useMutation } from '@tanstack/react-query';
import { api } from '../../api/client';

export type Activation =
  Contracts.LandlordApplication.paths['/candidatures-bailleurs/activation-initiale']['post']['requestBody']['content']['application/json'];

const retryLater = 'L’opération a échoué. Veuillez réessayer dans un instant.';

export function useActivateLandlord() {
  return useMutation({
    mutationFn: async (body: Activation) => {
      const { response } = await api.landlordApplication.POST(
        '/candidatures-bailleurs/activation-initiale',
        { body },
      );
      if (response.status === 400) {
        throw new Error('Ce lien n’est plus valable. Demandez-en un nouveau à Zeyna.');
      }
      if (response.status === 409) throw new Error('Cet identifiant est déjà utilisé.');
      if (!response.ok) throw new Error(retryLater);
    },
  });
}

export function useSendAttachCode() {
  return useMutation({
    mutationFn: async () => {
      const { response } = await api.authentication.POST('/auth/rattachements-demandes-visite/code');
      if (response.status === 429) {
        throw new Error('Trop de demandes de code. Veuillez réessayer plus tard.');
      }
      if (!response.ok) throw new Error(retryLater);
    },
  });
}

export function useVerifyAttachCode() {
  return useMutation({
    mutationFn: async (code: string) => {
      const { response } = await api.authentication.POST(
        '/auth/rattachements-demandes-visite/verification',
        { body: { code } },
      );
      if (response.status === 400) throw new Error('Code invalide ou expiré.');
      if (!response.ok) throw new Error(retryLater);
    },
  });
}
