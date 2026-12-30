import { type FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { Field } from '../../components/form/Field';
import { SubmitArea } from '../../components/form/SubmitArea';
import { homeFor, useLogin } from '../../features/auth/auth';
import { focusFirstError, readForm } from '../../lib/validation';
import { AuthCard } from './AuthCard';

type Errors = { identifiantConnexion?: string; motDePasse?: string };

export function LoginPage() {
  const login = useLogin();
  const navigate = useNavigate();
  const state = useLocation().state as { notice?: string; next?: string } | null;
  const [errors, setErrors] = useState<Errors>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (login.isPending) return;
    const form = event.currentTarget;
    const identifiantConnexion = readForm(form)('identifiantConnexion');
    // Un mot de passe est envoyé tel quel, espaces comprises.
    const motDePasse = String(new FormData(form).get('motDePasse') ?? '');

    const found: Errors = {};
    if (!identifiantConnexion) found.identifiantConnexion = 'Veuillez saisir votre identifiant.';
    if (!motDePasse) found.motDePasse = 'Veuillez saisir votre mot de passe.';
    setErrors(found);
    if (focusFirstError(form, found)) return;

    login.mutate(
      { identifiantConnexion, motDePasse },
      { onSuccess: (session) => navigate(state?.next ?? homeFor(session), { replace: true }) },
    );
  }

  return (
    <AuthCard
      title="Bienvenue sur votre espace."
      intro="Connectez-vous pour retrouver vos recherches et suivre vos demandes."
      notice={state?.notice}
      onSubmit={submit}
      footer={
        <>
          Vous n’avez pas encore de compte ?{' '}
          <Link to="/inscription" className="font-semibold text-ink">
            Créer un compte
          </Link>
        </>
      }
    >
      <Field
        name="identifiantConnexion"
        label="Identifiant de connexion"
        autoComplete="username"
        placeholder="Votre identifiant"
        error={errors.identifiantConnexion}
      />
      <Field
        name="motDePasse"
        label="Mot de passe"
        type="password"
        autoComplete="current-password"
        placeholder="Votre mot de passe"
        error={errors.motDePasse}
      />
      <Link to="/mot-de-passe-oublie" className="self-start text-[13px] font-medium">
        Mot de passe oublié ?
      </Link>
      <SubmitArea
        label="Se connecter"
        pending={login.isPending}
        failure={login.error?.message}
        className="w-full"
      />
    </AuthCard>
  );
}
