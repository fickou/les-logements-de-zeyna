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
  const notice = (useLocation().state as { notice?: string } | null)?.notice;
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
      { onSuccess: (session) => navigate(homeFor(session), { replace: true }) },
    );
  }

  return (
    <AuthCard
      title="Bon retour."
      intro="Connectez-vous pour suivre vos demandes et vos logements."
      notice={notice}
      onSubmit={submit}
      footer={
        <>
          Pas encore de compte ?{' '}
          <Link to="/inscription" className="font-semibold underline">
            Créer un compte
          </Link>
        </>
      }
    >
      <Field
        name="identifiantConnexion"
        label="Identifiant de connexion"
        autoComplete="username"
        error={errors.identifiantConnexion}
      />
      <Field
        name="motDePasse"
        label="Mot de passe"
        type="password"
        autoComplete="current-password"
        error={errors.motDePasse}
      />
      <Link to="/mot-de-passe-oublie" className="self-end text-xs font-semibold underline">
        Mot de passe oublié ?
      </Link>
      <SubmitArea label="Se connecter" pending={login.isPending} failure={login.error?.message} />
    </AuthCard>
  );
}
