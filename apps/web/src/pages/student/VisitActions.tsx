import { type FormEvent, useState } from 'react';
import { Field } from '../../components/form/Field';
import { useVisitAction, type VisitDetail } from '../../features/student/visits';
import { readForm } from '../../lib/validation';

const primary =
  'min-h-11 rounded-md bg-brand px-5 text-[13px] font-semibold text-white disabled:opacity-60';
const secondary = 'min-h-11 rounded-md border border-line bg-white px-5 text-[13px] font-semibold';

/** Actions possibles selon le statut de la demande. */
export function VisitActions({ visit, slot }: { visit: VisitDetail; slot?: string }) {
  const action = useVisitAction(visit.demandeVisiteId);
  const [panel, setPanel] = useState<'otherTime' | 'cancel'>();
  const [error, setError] = useState<string>();
  const status = visit.statut;
  const planned = status === 'PLANIFIEE';
  const canCancel = [
    'NOUVELLE',
    'EN_VERIFICATION',
    'ATTENTE_BAILLEUR',
    'ATTENTE_ETUDIANT',
    'CRENEAU_A_CONVENIR',
    'PLANIFIEE',
  ].includes(status);

  if (!canCancel) return null;

  function open(next: 'otherTime' | 'cancel') {
    setError(undefined);
    setPanel(next);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = readForm(event.currentTarget)('message');
    if (!message || message.length > 500) {
      setError('Écrivez un message de 500 caractères au plus.');
      return;
    }
    action.mutate(
      { kind: panel === 'otherTime' ? 'otherTime' : 'askCancel', message },
      { onSuccess: () => setPanel(undefined) },
    );
  }

  return (
    <section className="flex flex-col gap-3 rounded-lg border border-line bg-subtle p-4">
      <h2 className="font-serif text-xl">Votre réponse</h2>
      {status === 'ATTENTE_ETUDIANT' && (
        <>
          <button
            type="button"
            disabled={!slot || action.isPending}
            onClick={() => slot && action.mutate({ kind: 'confirm', creneauId: slot })}
            className={primary}
          >
            Confirmer ce créneau
          </button>
          <button type="button" onClick={() => open('otherTime')} className={secondary}>
            Proposer un autre moment
          </button>
        </>
      )}
      <button
        type="button"
        onClick={() => open('cancel')}
        className="text-xs font-semibold underline"
      >
        Annuler ma demande
      </button>

      {/* Après confirmation, l’annulation passe par Zeyna (DEC-071). */}
      {panel === 'cancel' && !planned && (
        <div className="flex flex-col gap-2 text-[13px]">
          <p>Confirmez-vous l’annulation ?</p>
          <button
            type="button"
            disabled={action.isPending}
            onClick={() => action.mutate({ kind: 'cancel' })}
            className={primary}
          >
            Oui, annuler
          </button>
          <button type="button" onClick={() => setPanel(undefined)} className={secondary}>
            Garder ma demande
          </button>
        </div>
      )}
      {(panel === 'otherTime' || (panel === 'cancel' && planned)) && (
        <form noValidate onSubmit={submit} className="flex flex-col gap-2">
          <Field
            name="message"
            type="area"
            label={panel === 'otherTime' ? 'Vos disponibilités' : 'Motif de l’annulation'}
            error={error}
          />
          <button type="submit" disabled={action.isPending} className={primary}>
            Envoyer à Zeyna
          </button>
        </form>
      )}
      {action.isError && (
        <p role="alert" className="text-xs text-error">
          {action.error.message}
        </p>
      )}
    </section>
  );
}
