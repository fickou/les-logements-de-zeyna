import { Steps } from '../../components/Steps';
import { ApplicationForm } from './ApplicationForm';

const how = [
  ['Vous envoyez votre demande', 'Quelques informations suffisent.'],
  ['Zeyna étudie votre demande', 'Zeyna vous contacte pour la suite.'],
  [
    'Votre espace bailleur est activé',
    'Vous ajoutez vos logements. Chaque annonce est vérifiée par Zeyna avant publication.',
  ],
] as const;

export function OwnerPage() {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <div>
        <p className="text-xs font-semibold text-neutral">PROPOSER MON LOGEMENT</p>
        <h1 className="mt-3 font-serif text-3xl lg:text-[42px]">
          Proposez votre logement à Zeyna.
        </h1>
        <p className="mt-3 text-[13px] text-ink-muted">
          Remplissez cette demande, sans créer de compte. L’équipe Zeyna l’étudie et vous
          recontacte.
        </p>
        <h2 className="mt-6 font-serif text-xl">Comment ça se passe</h2>
        <Steps items={how} />
      </div>
      <ApplicationForm />
    </div>
  );
}
