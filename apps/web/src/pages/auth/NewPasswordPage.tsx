import { type FormEvent, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { Field } from '../../components/form/Field';
import { SubmitArea } from '../../components/form/SubmitArea';
import { passwordErrors, useResetPassword } from '../../features/auth/auth';
import { focusFirstError, readForm } from '../../lib/validation';
import { AuthCard } from './AuthCard';

type Errors = { code?: string; motDePasse?: string; confirmation?: string };

export function NewPasswordPage() {
  const reset = useResetPassword();
  const navigate = useNavigate();
  const identifiant = (useLocation().state as { identifiant?: string } | null)?.identifiant;
  const [errors, setErrors] = useState<Errors>({});

  if (!identifiant) return <Navigate to="/mot-de-passe-oublie" replace />;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (reset.isPending || !identifiant) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const code = readForm(form)('code');
    const motDePasse = String(data.get('motDePasse') ?? '');

    const found: Errors = passwordErrors(motDePasse, String(data.get('confirmation') ?? ''));
    if (!/^\d{6}$/.test(code)) found.code = 'Le code compte 6 chiffres.';
    setErrors(found);
    if (focusFirstError(form, found)) return;

    reset.mutate(
      { identifiantConnexion: identifiant, code, motDePasse },
      {
        onSuccess: () =>
          navigate('/connexion', { state: { notice: 'Mot de passe changé.' }, replace: true }),
      },
    );
  }

  return (
    <AuthCard
      title="Choisissez un nouveau mot de passe."
      intro="Saisissez le code reçu par e-mail, valable cinq minutes."
      onSubmit={submit}
      footer={
        <Link to="/mot-de-passe-oublie" className="font-semibold underline">
          Demander un autre code
        </Link>
      }
    >
      <Field name="code" label="Code reçu" autoComplete="one-time-code" error={errors.code} />
      <Field
        name="motDePasse"
        label="Nouveau mot de passe"
        type="password"
        autoComplete="new-password"
        placeholder="15 caractères au moins"
        error={errors.motDePasse}
      />
      <Field
        name="confirmation"
        label="Confirmation du mot de passe"
        type="password"
        autoComplete="new-password"
        error={errors.confirmation}
      />
      <SubmitArea
        label="Changer mon mot de passe"
        pending={reset.isPending}
        failure={reset.error?.message}
        className="w-full"
      />
    </AuthCard>
  );
}
