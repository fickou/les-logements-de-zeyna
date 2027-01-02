import { type FormEvent, useState } from 'react';
import { Link } from 'react-router';
import { ChoicePills } from '../../components/form/ChoicePills';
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
      <section role="status" className="rounded-md border border-line bg-subtle p-4">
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
      className="flex flex-col gap-4 rounded-lg border border-line bg-subtle p-4 lg:p-8"
    >
      <h2 className="font-serif text-xl lg:text-[26px]">Envoyer un message</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Field
          name="nom"
          label="Nom"
          autoComplete="name"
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
      </div>
      <Field
        name="emailContact"
        label="E-mail (facultatif)"
        type="email"
        autoComplete="email"
        placeholder="Votre adresse e-mail"
        error={errors.emailContact}
      />
      <ChoicePills name="profilDeclare" legend="Vous êtes" options={profiles} />
      <Field
        name="contenu"
        label="Message"
        type="area"
        rows={5}
        placeholder="Écrivez votre message…"
        error={errors.contenu}
      />
      <SubmitArea label="Envoyer le message" pending={send.isPending} failure={send.error?.message} />
      <p className="text-xs text-ink-muted">L’équipe Zeyna est disponible 24h/24.</p>
    </form>
  );
}
