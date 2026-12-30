import { type FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { Field } from '../../components/form/Field';
import { SubmitArea } from '../../components/form/SubmitArea';
import { useActivateLandlord } from '../../features/auth/account';
import { passwordErrors } from '../../features/auth/auth';
import { focusFirstError, readForm } from '../../lib/validation';
import { AuthCard } from './AuthCard';

type Errors = {
  identifiantConnexion?: string;
  motDePasse?: string;
  confirmation?: string;
  conditions?: string;
};

export function ActivationPage() {
  // Le jeton voyage après le « # » : il n’est pas envoyé au serveur avec l’adresse.
  const jeton = new URLSearchParams(useLocation().hash.slice(1)).get('jeton');
  const activate = useActivateLandlord();
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Errors>({});

  if (!jeton) {
    return (
      <>
        <h1 className="font-serif text-2xl">Lien d’activation incomplet.</h1>
        <p className="mt-2 text-[13px]">Ouvrez le lien reçu par e-mail, ou contactez Zeyna.</p>
        <Link to="/contact" className="mt-4 inline-block font-semibold underline">
          Contacter Zeyna
        </Link>
      </>
    );
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (activate.isPending || !jeton) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const identifiantConnexion = readForm(form)('identifiantConnexion');
    const motDePasse = String(data.get('motDePasse') ?? '');

    const found: Errors = passwordErrors(motDePasse, String(data.get('confirmation') ?? ''));
    if (!identifiantConnexion || identifiantConnexion.length > 100) {
      found.identifiantConnexion = 'Choisissez un identifiant de 100 caractères au plus.';
    }
    if (!data.has('conditions')) found.conditions = 'Votre accord est nécessaire.';
    setErrors(found);
    if (focusFirstError(form, found)) return;

    activate.mutate(
      { jeton, identifiantConnexion, motDePasse },
      {
        onSuccess: () =>
          navigate('/connexion', {
            state: { notice: 'Votre espace bailleur est activé. Connectez-vous.' },
            replace: true,
          }),
      },
    );
  }

  return (
    <AuthCard
      title="Votre demande est validée."
      intro="Choisissez un mot de passe pour activer votre espace bailleur."
      onSubmit={submit}
      footer={
        <Link to="/contact" className="font-semibold underline">
          Besoin d’aide ?
        </Link>
      }
    >
      <Field
        name="identifiantConnexion"
        label="Identifiant"
        autoComplete="username"
        placeholder="Choisissez un identifiant"
        error={errors.identifiantConnexion}
      />
      <Field
        name="motDePasse"
        label="Mot de passe"
        type="password"
        autoComplete="new-password"
        placeholder="Choisissez un mot de passe"
        error={errors.motDePasse}
      />
      <Field
        name="confirmation"
        label="Confirmation du mot de passe"
        type="password"
        autoComplete="new-password"
        placeholder="Saisissez à nouveau votre mot de passe"
        error={errors.confirmation}
      />
      <p className="text-xs text-ink-muted">15 caractères minimum.</p>
      <label className="flex items-start gap-2 text-xs">
        <input type="checkbox" name="conditions" className="mt-0.5" />
        J’accepte les conditions d’utilisation et la politique de confidentialité.
      </label>
      {errors.conditions && <p className="text-xs text-error">{errors.conditions}</p>}
      <SubmitArea
        label="Activer mon espace"
        pending={activate.isPending}
        failure={activate.error?.message}
        className="w-full"
      />
    </AuthCard>
  );
}
