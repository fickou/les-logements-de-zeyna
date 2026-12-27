import type * as Contracts from '@zeyna/contracts';
import { useMutation } from '@tanstack/react-query';
import { api } from '../../api/client';

export type MessageInput =
  Contracts.Public.paths['/public/messages']['post']['requestBody']['content']['application/json'];

export function useSendMessage() {
  return useMutation({
    mutationFn: async (body: MessageInput) => {
      const { data } = await api.public.POST('/public/messages', { body });
      if (!data) throw new Error('Votre message n’a pas pu être envoyé. Veuillez réessayer.');
      return data;
    },
  });
}
