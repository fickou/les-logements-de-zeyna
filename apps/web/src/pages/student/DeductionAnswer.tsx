import { type FormEvent, useState } from 'react';
import { Field } from '../../components/form/Field';
import { SubmitArea } from '../../components/form/SubmitArea';
import { shortDate } from '../../features/student/dates';
import { type Rental, useAnswerDeduction } from '../../features/student/location';
import { formatFcfa } from '../../features/listings/listings';
import { readForm } from '../../lib/validation';

const outcomes = { VALIDEE: 'Retenue validée par Zeyna.', REFUSEE: 'Retenue refusée par Zeyna.' };

export function DeductionAnswer({ deduction }: { deduction: NonNullable<Rental['retenue']> }) {
  const answer = useAnswerDeduction(deduction.retenueId);
  const [error, setError] = useState<string>();
  const open =
    deduction.statut === 'PROPOSEE' &&
    deduction.dateLimiteReponse >= new Date().toISOString().slice(0, 10);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (answer.isPending) return;
    const text = readForm(event.currentTarget)('reponse');
    if (!text || text.length > 1000) {
      setError('Écrivez une réponse de 1 000 caractères au plus.');
      return;
    }
    setError(undefined);
    answer.mutate(text);
  }

  return (
    <section className="rounded-lg border border-line bg-subtle p-5">
      <h2 className="text-lg font-semibold">Retenue sur la caution</h2>
      <p className="mt-2 font-serif text-2xl">{formatFcfa(deduction.montant)}</p>
      <p className="mt-2 text-[13px]">{deduction.motif}</p>
      {deduction.statut !== 'PROPOSEE' && (
        <p className="mt-2 text-[13px] font-semibold">{outcomes[deduction.statut]}</p>
      )}
      {answer.isSuccess && (
        <p role="status" className="mt-3 text-[13px] text-success">
          Votre réponse a été envoyée à Zeyna.
        </p>
      )}
      {open && !answer.isSuccess && (
        <form noValidate onSubmit={submit} className="mt-3 flex flex-col gap-3">
          <p className="text-xs text-ink-muted">
            Vous avez jusqu’au {shortDate(deduction.dateLimiteReponse)} pour répondre.
          </p>
          <Field
            name="reponse"
            type="area"
            label="Votre réponse"
            placeholder="Expliquez votre accord ou votre désaccord"
            error={error}
          />
          <SubmitArea
            label="Envoyer ma réponse"
            pending={answer.isPending}
            failure={answer.error?.message}
          />
        </form>
      )}
    </section>
  );
}
