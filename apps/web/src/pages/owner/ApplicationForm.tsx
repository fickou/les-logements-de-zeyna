import { type FormEvent, useState } from 'react';
import { Field } from '../../components/form/Field';
import { SubmitArea } from '../../components/form/SubmitArea';
import { type ApplicationInput, useSubmitApplication } from '../../features/applications/application';
import { focusFirstError, isEmail, isPhone, phoneError, readForm } from '../../lib/validation';
import { ApplicationSent } from './ApplicationSent';

const qualities = [
  ['PROPRIETAIRE', 'Propriétaire'],
  ['TITULAIRE_AUTRE_DROIT', 'Titulaire d’un autre droit'],
  ['REPRESENTANT_MANDATE', 'Mandataire'],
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
    if (!Number.isInteger(count) || count < 1 || count > 100) {
      found.nombreLogementsEnvisages = 'Indiquez un nombre entre 1 et 100.';
    }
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
      className="flex flex-col gap-3 rounded-md border border-line bg-sand p-4"
    >
      <h2 className="font-serif text-xl">Votre demande</h2>
      <Field name="prenom" label="Prénom" autoComplete="given-name" error={errors.prenom} />
      <Field name="nom" label="Nom" autoComplete="family-name" error={errors.nom} />
      <Field
        name="telephonePrincipal"
        label="Téléphone / WhatsApp"
        type="tel"
        autoComplete="tel"
        error={errors.telephonePrincipal}
      />
      <Field
        name="emailContact"
        label="E-mail"
        type="email"
        autoComplete="email"
        error={errors.emailContact}
      />
      <label className="flex flex-col gap-1 text-xs font-semibold">
        Vous êtes
        <select
          name="qualiteGeneraleDeclaree"
          aria-label="Vous êtes"
          className="rounded-md border border-field bg-white px-3 py-2.5 text-[13px] font-medium"
        >
          {qualities.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <Field
        name="nombreLogementsEnvisages"
        label="Nombre de logements à proposer"
        type="number"
        error={errors.nombreLogementsEnvisages}
      />
      <Field name="quartierPrincipal" label="Quartier principal" error={errors.quartierPrincipal} />
      <Field name="message" label="Message (facultatif)" type="area" error={errors.message} />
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
    </form>
  );
}
