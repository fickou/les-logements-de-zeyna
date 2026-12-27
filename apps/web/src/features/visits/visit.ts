import type * as Contracts from '@zeyna/contracts';
import { useMutation } from '@tanstack/react-query';
import { api } from '../../api/client';

export type VisitInput =
  Contracts.Student.paths['/visites/demandes']['post']['requestBody']['content']['application/json'];

export type VisitErrors = Partial<
  Record<'nomContact' | 'telephoneContact' | 'emailContact' | 'message', string>
>;

/** Mêmes limites que le contrat, pour signaler l’erreur avant l’envoi. */
export function validateVisit(input: VisitInput): VisitErrors {
  const errors: VisitErrors = {};
  if (!input.nomContact) errors.nomContact = 'Veuillez renseigner votre nom.';
  else if (input.nomContact.length > 100) errors.nomContact = '100 caractères au plus.';

  const digits = input.telephoneContact.replace(/\D/g, '');
  if (digits.length < 9 || input.telephoneContact.length > 32) {
    errors.telephoneContact = 'Numéro invalide. Exemple : 77 000 00 00.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.emailContact) || input.emailContact.length > 254) {
    errors.emailContact = 'Adresse e-mail invalide.';
  }
  if ((input.message?.length ?? 0) > 1000) errors.message = '1 000 caractères au plus.';
  return errors;
}

const failures: Record<number, string> = {
  404: 'Ce logement n’est plus disponible.',
  409: 'Une demande de visite est déjà en cours pour ce logement.',
};

export function useRequestVisit() {
  return useMutation({
    mutationFn: async (body: VisitInput) => {
      const { data, response } = await api.student.POST('/visites/demandes', { body });
      if (!data) {
        throw new Error(
          failures[response.status] ??
            'Votre demande n’a pas pu être envoyée. Veuillez réessayer.',
        );
      }
      return data;
    },
  });
}
