import { type FormEvent, useState } from 'react';
import { Link } from 'react-router';
import { Field } from '../../components/form/Field';
import { SubmitArea } from '../../components/form/SubmitArea';
import { type MessageInput, useSendMessage } from '../../features/contact/message';
import { focusFirstError, isEmail, isPhone, phoneError, readForm } from '../../lib/validation';

const profiles = [
  ['ETUDIANT', 'Étudiant'],
  ['BAILLEUR', 'Bailleur'],
  ['AUTRE', 'Autre'],
] as const;

type Errors = Partial<Record<'nom' | 'telephonePrincipal' | 'emailContact' | 'contenu', string>>;

export function ContactForm() {
  const send = useSendMessage();
  const [errors, setErrors] = useState<Errors>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (send.isPending) return;
    const form = event.currentTarget;
    const value = readForm(form);
    const email = value('emailContact');
    const input: MessageInput = {
      nom: value('nom'),
      telephonePrincipal: value('telephonePrincipal'),
      contenu: value('contenu'),
      profilDeclare: value('profilDeclare') as NonNullable<MessageInput['profilDeclare']>,
      ...(email ? { emailContact: email } : {}),
    };

    const found: Errors = {};
    if (!input.nom || input.nom.length > 100) found.nom = 'Veuillez renseigner votre nom.';
    if (!isPhone(input.telephonePrincipal)) found.telephonePrincipal = phoneError;
    if (email && !isEmail(email)) found.emailContact = 'Adresse e-mail invalide.';
    if (!input.contenu || input.contenu.length > 2000) {
      found.contenu = 'Écrivez un message de 2 000 caractères au plus.';
    }
    setErrors(found);
    if (!focusFirstError(form, found)) send.mutate(input);
  }

  if (send.isSuccess) {
    return (
      <section role="status" className="rounded-md border border-line bg-sand p-4">
        <h2 className="font-serif text-2xl">Message envoyé</h2>
        <p className="mt-2 text-[13px]">Merci. L’équipe Zeyna vous répondra dès que possible.</p>
        <Link
          to="/"
          className="mt-4 block rounded-md bg-brand py-3 text-center text-[13px] font-semibold text-white"
        >
          Retour à l’accueil
        </Link>
      </section>
    );
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      aria-label="Envoyer un message"
      className="flex flex-col gap-3 rounded-md border border-line bg-sand p-4"
    >
      <h2 className="font-serif text-xl">Envoyer un message</h2>
      <Field name="nom" label="Nom" autoComplete="name" error={errors.nom} />
      <Field
        name="telephonePrincipal"
        label="Téléphone / WhatsApp"
        type="tel"
        autoComplete="tel"
        error={errors.telephonePrincipal}
      />
      <Field
        name="emailContact"
        label="E-mail (facultatif)"
        type="email"
        autoComplete="email"
        error={errors.emailContact}
      />
      <fieldset>
        <legend className="text-xs font-semibold">Vous êtes</legend>
        <div className="mt-2 flex flex-wrap gap-4 text-[13px]">
          {profiles.map(([value, label]) => (
            <label key={value} className="flex min-h-8 items-center gap-2">
              <input
                type="radio"
                name="profilDeclare"
                value={value}
                defaultChecked={value === 'ETUDIANT'}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <Field name="contenu" label="Message" type="area" error={errors.contenu} />
      <SubmitArea label="Envoyer le message" pending={send.isPending} failure={send.error?.message} />
      <p className="text-xs text-ink-muted">L’équipe Zeyna est disponible 24h/24.</p>
    </form>
  );
}
