import { type FormEvent, useState } from 'react';
import { Link, Navigate } from 'react-router';
import { Field } from '../../components/form/Field';
import { SubmitArea } from '../../components/form/SubmitArea';
import { useSendAttachCode, useVerifyAttachCode } from '../../features/auth/account';
import { useSession } from '../../features/auth/auth';
import { focusFirstError, readForm } from '../../lib/validation';
import { AuthCard } from './AuthCard';

/** Rattache au compte les demandes de visite faites sans connexion (DEC-005). */
export function AttachRequestPage() {
  const session = useSession();
  const send = useSendAttachCode();
  const verify = useVerifyAttachCode();
  const [error, setError] = useState<string>();

  if (session.isPending) return <p role="status">Chargement…</p>;
  if (!session.data) return <Navigate to="/connexion" replace />;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (send.isPending || verify.isPending) return;
    if (!send.isSuccess) {
      send.mutate();
      return;
    }
    const form = event.currentTarget;
    const code = readForm(form)('code');
    const found = /^\d{6}$/.test(code) ? {} : { code: 'Le code compte 6 chiffres.' };
    setError(found.code);
    if (!focusFirstError(form, found)) verify.mutate(code);
  }

  const later = (
    <Link to="/mon-espace" className="font-semibold underline">
      {verify.isSuccess ? 'Aller à mon espace' : 'Plus tard'}
    </Link>
  );

  return (
    <AuthCard
      title="Retrouvez vos demandes."
      intro="Un code envoyé à l’adresse e-mail de votre compte rattache les demandes de visite faites avec cette adresse."
      notice={verify.isSuccess ? 'Vos demandes sont rattachées à votre compte.' : undefined}
      onSubmit={submit}
      footer={later}
    >
      {!verify.isSuccess && (
        <>
          {send.isSuccess && (
            <Field name="code" label="Code reçu" autoComplete="one-time-code" error={error} />
          )}
          <SubmitArea
            label={send.isSuccess ? 'Valider le code' : 'Recevoir un code'}
            pending={send.isPending || verify.isPending}
            failure={(verify.error ?? send.error)?.message}
            className="w-full"
          />
        </>
      )}
    </AuthCard>
  );
}
