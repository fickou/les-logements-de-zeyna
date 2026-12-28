import type * as Contracts from '@zeyna/contracts';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../api/client';
import { setCsrfToken } from '../../api/csrf';

type Paths = Contracts.Authentication.paths;
export type Session = Paths['/auth/session']['get']['responses'][200]['content']['application/json'];
type Login = Paths['/auth/sessions']['post']['requestBody']['content']['application/json'];
export type Registration =
  Paths['/auth/inscriptions/etudiants']['post']['requestBody']['content']['application/json'];
type Reset =
  Paths['/auth/mot-de-passe/reinitialisation']['post']['requestBody']['content']['application/json'];

const sessionKey = ['session'];
const retryLater = 'L’opération a échoué. Veuillez réessayer dans un instant.';
const tooMany = 'Trop de tentatives. Veuillez réessayer plus tard.';

function fail(status: number, messages: Record<number, string> = {}): never {
  throw new Error(messages[status] ?? (status === 429 ? tooMany : retryLater));
}

/** `null` : personne n’est connecté. */
export function useSession() {
  return useQuery({
    queryKey: sessionKey,
    retry: false,
    staleTime: 60_000,
    queryFn: async (): Promise<Session | null> => {
      const { data, response } = await api.authentication.GET('/auth/session');
      if (response.status === 401) return null;
      if (!data) throw new Error('Session indisponible');
      setCsrfToken(data.csrfToken);
      return data;
    },
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body: Login) => {
      const { data, response } = await api.authentication.POST('/auth/sessions', { body });
      if (!data) fail(response.status, { 401: 'Identifiant ou mot de passe incorrect.' });
      return data;
    },
    onSuccess: (session) => {
      setCsrfToken(session.csrfToken);
      queryClient.setQueryData(sessionKey, session);
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const { response } = await api.authentication.DELETE('/auth/session');
      if (!response.ok && response.status !== 401) fail(response.status);
    },
    onSuccess: () => {
      setCsrfToken(null);
      // Aucune donnée privée ne reste en mémoire après la déconnexion.
      queryClient.clear();
      queryClient.setQueryData(sessionKey, null);
    },
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: async (body: Registration) => {
      const { data, response } = await api.authentication.POST('/auth/inscriptions/etudiants', {
        body,
      });
      if (!data) fail(response.status, { 409: 'Cet identifiant est déjà utilisé.' });
      return data;
    },
  });
}

export function useRequestResetCode() {
  return useMutation({
    mutationFn: async (identifiantConnexion: string) => {
      const { response } = await api.authentication.POST('/auth/mot-de-passe/code', {
        body: { identifiantConnexion },
      });
      if (!response.ok) fail(response.status);
    },
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: async (body: Reset) => {
      const { response } = await api.authentication.POST('/auth/mot-de-passe/reinitialisation', {
        body,
      });
      if (!response.ok) fail(response.status, { 400: 'Code invalide ou expiré.' });
    },
  });
}

/** Espace d’arrivée après connexion. */
export function homeFor(session: Pick<Session, 'profilActif' | 'rolesInternes'>) {
  if (session.rolesInternes.includes('ADMINISTRATEUR')) return '/admin';
  return session.profilActif === 'BAILLEUR' ? '/bailleur' : '/mon-espace';
}

export function passwordErrors(password: string, confirmation: string) {
  return {
    ...(password.length < 15 || password.length > 128
      ? { motDePasse: 'Le mot de passe compte de 15 à 128 caractères.' }
      : {}),
    ...(password !== confirmation
      ? { confirmation: 'Les deux mots de passe sont différents.' }
      : {}),
  };
}
