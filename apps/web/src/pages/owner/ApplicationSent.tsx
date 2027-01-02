import { Link } from 'react-router';
import { Steps } from '../../components/Steps';

const next = [
  ['Étude de votre demande', 'Zeyna vérifie les informations transmises.'],
  ['Prise de contact', 'Zeyna vous appelle ou vous écrit sur WhatsApp.'],
  ['Activation de votre espace', 'Vous recevez un lien pour choisir votre mot de passe.'],
] as const;

export function ApplicationSent({ reference }: { reference: string }) {
  return (
    <section role="status" className="rounded-md border border-line bg-subtle p-4">
      <h2 className="font-serif text-2xl">Votre demande est envoyée.</h2>
      <p className="mt-2 text-[13px]">
        Merci. Zeyna étudie votre demande et vous recontacte par téléphone ou WhatsApp.
      </p>
      <p className="mt-2 text-[13px] font-semibold">Référence : {reference}</p>
      <Steps items={next} />
      <div className="mt-4 flex flex-col gap-3 text-center text-[13px] font-semibold md:flex-row">
        <Link to="/" className="rounded-md bg-brand px-5 py-3 text-white">
          Retour à l’accueil
        </Link>
        <Link to="/logements" className="rounded-md border border-line bg-white px-5 py-3">
          Voir les logements
        </Link>
      </div>
    </section>
  );
}
