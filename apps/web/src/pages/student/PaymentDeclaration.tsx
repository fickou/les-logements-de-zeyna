import { type FormEvent, useState } from 'react';
import { ChoicePills } from '../../components/form/ChoicePills';
import { Field } from '../../components/form/Field';
import { SubmitArea } from '../../components/form/SubmitArea';
import { type Declaration, useDeclarePayment } from '../../features/student/location';
import { focusFirstError, readForm } from '../../lib/validation';

const modes = [
  ['MOBILE_MONEY', 'Mobile money'],
  ['ESPECES', 'Espèces'],
] as const;

export function PaymentDeclaration({ echeanceId }: { echeanceId: string }) {
  const declare = useDeclarePayment(echeanceId);
  const [errors, setErrors] = useState<{ datePaiement?: string; reference?: string }>({});
  const today = new Date().toISOString().slice(0, 10);

  if (declare.isSuccess) {
    return (
      <p role="status" className="mt-3 text-[13px] text-success">
        Paiement déclaré. Zeyna va le confirmer.
      </p>
    );
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (declare.isPending) return;
    const form = event.currentTarget;
    const value = readForm(form);
    const datePaiement = value('datePaiement');
    const mode = value('mode') as Declaration['mode'];
    const reference = value('reference');

    const found: typeof errors = {};
    if (!datePaiement || datePaiement > today) {
      found.datePaiement = 'Indiquez la date à laquelle vous avez payé.';
    }
    if (mode === 'MOBILE_MONEY' && !reference) {
      found.reference = 'La référence est obligatoire pour le mobile money.';
    }
    setErrors(found);
    if (focusFirstError(form, found)) return;
    declare.mutate({ datePaiement, mode, ...(reference ? { reference } : {}) });
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      aria-label="Déclarer un paiement"
      className="mt-4 flex flex-col gap-3"
    >
      <Field name="datePaiement" type="date" label="Date du paiement" error={errors.datePaiement} />
      <ChoicePills name="mode" legend="Mode de paiement" options={modes} />
      <Field name="reference" label="Référence" error={errors.reference} />
      <SubmitArea
        label="Envoyer ma déclaration"
        pending={declare.isPending}
        failure={declare.error?.message}
      />
    </form>
  );
}
