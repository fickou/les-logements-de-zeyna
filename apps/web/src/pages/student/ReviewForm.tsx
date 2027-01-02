import type { FormEvent } from 'react';
import { ChoicePills } from '../../components/form/ChoicePills';
import { Field } from '../../components/form/Field';
import { SubmitArea } from '../../components/form/SubmitArea';
import { type Review, useVisitAction, type VisitDetail } from '../../features/student/visits';
import { readForm } from '../../lib/validation';

const choices = [
  ['INTERESSE', 'Intéressé'],
  ['PAS_INTERESSE', 'Pas intéressé'],
] as const;

export function ReviewForm({ visit }: { visit: VisitDetail }) {
  const action = useVisitAction(visit.demandeVisiteId);

  if (visit.avis) {
    return (
      <section className="rounded-lg border border-line bg-subtle p-5">
        <h2 className="font-serif text-xl">Avis envoyé</h2>
        <p className="mt-2 text-[13px]">
          {visit.avis.reponseInteret === 'INTERESSE' ? 'Intéressé' : 'Pas intéressé'}
          {visit.avis.commentaire ? ` · ${visit.avis.commentaire}` : ''}
        </p>
      </section>
    );
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = readForm(event.currentTarget);
    const commentaire = value('commentaire');
    action.mutate({
      kind: 'review',
      review: {
        reponseInteret: value('reponseInteret') as Review['reponseInteret'],
        ...(commentaire ? { commentaire } : {}),
      },
    });
  }

  return (
    <form
      onSubmit={submit}
      aria-label="Votre avis"
      className="flex flex-col gap-3 rounded-lg border border-line bg-subtle p-5"
    >
      <h2 className="font-serif text-xl">Ce logement vous a plu ?</h2>
      <ChoicePills name="reponseInteret" legend="Votre réponse" options={choices} />
      <Field name="commentaire" type="area" label="Commentaire (facultatif)" />
      <SubmitArea
        label="Envoyer mon avis"
        pending={action.isPending}
        failure={action.error?.message}
      />
    </form>
  );
}
