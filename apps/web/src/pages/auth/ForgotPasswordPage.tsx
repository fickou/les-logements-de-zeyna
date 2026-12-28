import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Field } from '../../components/form/Field';
import { SubmitArea } from '../../components/form/SubmitArea';
import { useRequestResetCode } from '../../features/auth/auth';
import { focusFirstError, readForm } from '../../lib/validation';
import { AuthCard } from './AuthCard';

export function ForgotPasswordPage() {
  const request = useRequestResetCode();
  const navigate = useNavigate();
  const [error, setError] = useState<string>();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (request.isPending) return;
    const form = event.currentTarget;
    const identifiant = readForm(form)('identifiantConnexion');
    const found = identifiant ? {} : { identifiantConnexion: 'Veuillez saisir votre identifiant.' };
    setError(found.identifiantConnexion);
    if (focusFirstError(form, found)) return;

    request.mutate(identifiant, {
      onSuccess: () => navigate('/mot-de-passe-oublie/nouveau', { state: { identifiant } }),
    });
  }

  return (
    <AuthCard
      title="Mot de passe oublié."
      intro="Saisissez votre identifiant. Si un compte existe, un code est envoyé à son adresse e-mail."
      onSubmit={submit}
      footer={
        <Link to="/connexion" className="font-semibold underline">
          Retour à la connexion
        </Link>
      }
    >
      <Field
        name="identifiantConnexion"
        label="Identifiant de connexion"
        autoComplete="username"
        error={error}
      />
      <SubmitArea
        label="Recevoir un code"
        pending={request.isPending}
        failure={request.error?.message}
        className="w-full"
      />
    </AuthCard>
  );
}
