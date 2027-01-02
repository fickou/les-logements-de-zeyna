import { PageHeading } from '../../components/PageHeading';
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
    <>
      <PageHeading
        eyebrow="PROPOSER MON LOGEMENT"
        title="Proposez votre logement à Zeyna."
        intro="Remplissez cette demande, sans créer de compte. L’équipe Zeyna l’étudie et vous recontacte."
      />
      <div className="mt-6 grid items-start gap-5 lg:mt-10 lg:grid-cols-[380px_1fr]">
        <section className="rounded-lg border border-line bg-subtle p-6">
          <h2 className="font-serif text-xl lg:text-2xl">Comment ça se passe</h2>
          <Steps items={how} />
        </section>
        <ApplicationForm />
      </div>
    </>
  );
}
