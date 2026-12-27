import type * as Contracts from '@zeyna/contracts';
import { useMutation } from '@tanstack/react-query';
import { api } from '../../api/client';

export type ApplicationInput =
  Contracts.LandlordApplication.paths['/candidatures-bailleurs']['post']['requestBody']['content']['application/json'];

export function useSubmitApplication() {
  return useMutation({
    mutationFn: async (body: ApplicationInput) => {
      const { data, response } = await api.landlordApplication.POST('/candidatures-bailleurs', {
        body,
      });
      if (!data) {
        throw new Error(
          response.status === 409
            ? 'Une demande est déjà en cours pour vous.'
            : 'Votre demande n’a pas pu être envoyée. Veuillez réessayer.',
        );
      }
      return data;
    },
  });
}
