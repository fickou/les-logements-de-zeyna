import type * as Contracts from '@zeyna/contracts';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../api/client';

export type ProfileUpdate =
  Contracts.Student.paths['/etudiant/profil']['patch']['requestBody']['content']['application/json'];

const key = ['student', 'profil'];

export function useProfile() {
  return useQuery({
    queryKey: key,
    queryFn: async () => {
      const { data } = await api.student.GET('/etudiant/profil');
      if (!data) throw new Error('Profil indisponible');
      return data;
    },
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body: ProfileUpdate) => {
      const { data } = await api.student.PATCH('/etudiant/profil', { body });
      if (!data) throw new Error('Vos informations n’ont pas été enregistrées.');
      return data;
    },
    onSuccess: (profile) => queryClient.setQueryData(key, profile),
  });
}
