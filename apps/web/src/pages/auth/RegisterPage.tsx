import { type FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { Field } from '../../components/form/Field';
import { SubmitArea } from '../../components/form/SubmitArea';
import { passwordErrors, type Registration, useRegister } from '../../features/auth/auth';
import { focusFirstError, isEmail, isPhone, phoneError, readForm } from '../../lib/validation';
import { AuthCard } from './AuthCard';

type Errors = Partial<Record<keyof Registration | 'confirmation' | 'conditions', string>>;

export function RegisterPage() {
  const register = useRegister();
  const navigate = useNavigate();
  // Présent quand on arrive depuis la confirmation d’une demande de visite.
  const visit = useLocation().state as {
    reference?: string;
    titre?: string;
    next?: string;
  } | null;
  const [errors, setErrors] = useState<Errors>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (register.isPending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = readForm(form);
    const input: Registration = {
      prenom: value('prenom'),
      nom: value('nom'),
      emailContact: value('emailContact'),
      telephonePrincipal: value('telephonePrincipal'),
      identifiantConnexion: value('identifiantConnexion'),
      motDePasse: String(data.get('motDePasse') ?? ''),
    };

    const found: Errors = passwordErrors(input.motDePasse, String(data.get('confirmation') ?? ''));
    if (!input.prenom || input.prenom.length > 100) found.prenom = 'Veuillez saisir votre prénom.';
    if (!input.nom || input.nom.length > 100) found.nom = 'Veuillez saisir votre nom.';
    if (!isEmail(input.emailContact)) found.emailContact = 'Adresse e-mail invalide.';
    if (!isPhone(input.telephonePrincipal)) found.telephonePrincipal = phoneError;
    if (!input.identifiantConnexion || input.identifiantConnexion.length > 100) {
      found.identifiantConnexion = 'Choisissez un identifiant de 100 caractères au plus.';
    }
    if (!data.has('conditions')) found.conditions = 'Votre accord est nécessaire.';
    setErrors(found);
    if (focusFirstError(form, found)) return;

    register.mutate(input, {
      // L’inscription n’ouvre pas de session (DEC-084).
      onSuccess: () =>
        navigate('/connexion', {
          state: {
            notice: 'Compte créé. Vous pouvez vous connecter.',
            next: visit?.reference ? '/mon-espace/rattachement' : visit?.next,
          },
        }),
    });
  }

  return (
    <AuthCard
      title="Créez votre compte."
      intro={
        visit?.reference
          ? `Créez votre compte pour suivre votre demande n° ${visit.reference}.`
          : 'Rejoignez Les Logements de Zeyna pour suivre vos recherches et vos demandes.'
      }
      onSubmit={submit}
      footer={
        <>
          Vous avez déjà un compte ?{' '}
          <Link to="/connexion" className="font-semibold underline">
            Se connecter
          </Link>
        </>
      }
    >
      {visit?.reference && (
        <p className="rounded-md border border-line bg-white p-3 text-xs">
          <strong className="block">
            Demande n° {visit.reference} · {visit.titre}
          </strong>
          Vous pourrez la rattacher à votre compte avec un code reçu par e-mail.
        </p>
      )}
      <Field name="prenom" label="Prénom" autoComplete="given-name" placeholder="Votre prénom" error={errors.prenom} />
      <Field name="nom" label="Nom" autoComplete="family-name" placeholder="Votre nom" error={errors.nom} />
      <Field
        name="emailContact"
        label="Adresse e-mail"
        type="email"
        autoComplete="email"
        placeholder="nom@exemple.com"
        error={errors.emailContact}
      />
      <Field
        name="telephonePrincipal"
        label="Numéro de téléphone"
        type="tel"
        autoComplete="tel"
        placeholder="77 XXX XX XX"
        error={errors.telephonePrincipal}
      />
      <Field
        name="identifiantConnexion"
        label="Identifiant de connexion"
        autoComplete="username"
        placeholder="Choisissez un identifiant"
        error={errors.identifiantConnexion}
      />
      <Field
        name="motDePasse"
        label="Mot de passe"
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
        placeholder="Saisissez à nouveau votre mot de passe"
        error={errors.confirmation}
      />
      <label className="flex items-start gap-2 text-xs">
        <input type="checkbox" name="conditions" className="mt-0.5" />
        J’accepte les conditions d’utilisation et la politique de confidentialité.
      </label>
      {errors.conditions && <p className="text-xs text-error">{errors.conditions}</p>}
      <SubmitArea
        label={visit?.reference ? 'Créer mon compte et suivre ma demande' : 'Créer mon compte'}
        pending={register.isPending}
        failure={register.error?.message}
        className="w-full"
      />
    </AuthCard>
  );
}
