import { type FormEvent, useState } from 'react';
import { ChoicePills } from '../../components/form/ChoicePills';
import { Field } from '../../components/form/Field';
import { SubmitArea } from '../../components/form/SubmitArea';
import { type ApplicationInput, useSubmitApplication } from '../../features/applications/application';
import { focusFirstError, isEmail, isPhone, phoneError, readForm } from '../../lib/validation';
import { ApplicationSent } from './ApplicationSent';

const qualities = [
  ['PROPRIETAIRE', 'Propriétaire'],
  ['REPRESENTANT_MANDATE', 'Mandataire'],
] as const;

// Le contrat attend un nombre : la borne basse de chaque tranche est envoyée.
const counts = [
  ['1', '1'],
  ['2', '2 à 5'],
  ['6', '6 ou plus'],
] as const;

type Errors = Partial<Record<keyof ApplicationInput, string>>;

export function ApplicationForm() {
  const request = useSubmitApplication();
  const [errors, setErrors] = useState<Errors>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (request.isPending) return;
    const form = event.currentTarget;
    const value = readForm(form);
    const message = value('message');
    const email = value('emailContact');
    const count = Number(value('nombreLogementsEnvisages'));
    const consent = new FormData(form).has('consentementRecontact');

    const found: Errors = {};
    const required = (name: 'prenom' | 'nom' | 'quartierPrincipal', label: string) => {
      if (!value(name) || value(name).length > 100) found[name] = `Veuillez renseigner ${label}.`;
    };
    required('prenom', 'votre prénom');
    required('nom', 'votre nom');
    if (!isPhone(value('telephonePrincipal'))) found.telephonePrincipal = phoneError;
    // E-mail obligatoire : le lien d’activation y est envoyé (DEC-094).
    if (!isEmail(email)) found.emailContact = 'Veuillez renseigner une adresse e-mail valide.';
    required('quartierPrincipal', 'le quartier principal');
    if (message.length > 1000) found.message = '1 000 caractères au plus.';
    if (!consent) found.consentementRecontact = 'Votre accord est nécessaire pour vous recontacter.';
    setErrors(found);
    if (focusFirstError(form, found)) return;

    request.mutate({
      prenom: value('prenom'),
      nom: value('nom'),
      telephonePrincipal: value('telephonePrincipal'),
      emailContact: email,
      qualiteGeneraleDeclaree: value(
        'qualiteGeneraleDeclaree',
      ) as ApplicationInput['qualiteGeneraleDeclaree'],
      nombreLogementsEnvisages: count,
      quartierPrincipal: value('quartierPrincipal'),
      consentementRecontact: true,
      ...(message ? { message } : {}),
    });
  }

  if (request.isSuccess) return <ApplicationSent reference={request.data.referenceDemande} />;

  return (
    <form
      noValidate
      onSubmit={submit}
      aria-label="Votre demande"
      className="flex flex-col gap-4 rounded-lg border border-line bg-subtle p-4 lg:p-8"
    >
      <h2 className="font-serif text-xl lg:text-[26px]">Votre demande</h2>
      <div className="grid gap-4 md:grid-cols-2 md:gap-3.5">
        <Field
          name="prenom"
          label="Prénom"
          autoComplete="given-name"
          placeholder="Votre prénom"
          error={errors.prenom}
        />
        <Field
          name="nom"
          label="Nom"
          autoComplete="family-name"
          placeholder="Votre nom"
          error={errors.nom}
        />
        <Field
          name="telephonePrincipal"
          label="Téléphone / WhatsApp"
          type="tel"
          autoComplete="tel"
          placeholder="Votre numéro"
          error={errors.telephonePrincipal}
        />
        <Field
          name="emailContact"
          label="E-mail"
          type="email"
          autoComplete="email"
          placeholder="Votre adresse e-mail"
          error={errors.emailContact}
        />
      </div>
      <ChoicePills name="qualiteGeneraleDeclaree" legend="Vous êtes" options={qualities} />
      <ChoicePills
        name="nombreLogementsEnvisages"
        legend="Nombre de logements à proposer"
        options={counts}
      />
      <Field
        name="quartierPrincipal"
        label="Quartier principal"
        placeholder="Ex. Sanar, Boudiouck, Léona…"
        error={errors.quartierPrincipal}
      />
      <Field
        name="message"
        label="Message (facultatif)"
        type="area"
        placeholder="Précisions utiles pour Zeyna…"
        error={errors.message}
      />
      <label className="flex items-start gap-2 text-xs">
        <input type="checkbox" name="consentementRecontact" className="mt-0.5" />
        J’accepte d’être contacté par Zeyna au sujet de ma demande.
      </label>
      {errors.consentementRecontact && (
        <p className="text-xs text-error">{errors.consentementRecontact}</p>
      )}
      <SubmitArea
        label="Envoyer ma demande"
        pending={request.isPending}
        failure={request.error?.message}
      />
      <p className="text-xs text-ink-muted">
        Aucun compte n’est nécessaire. Zeyna vous recontacte pour la suite.
      </p>
    </form>
  );
}
