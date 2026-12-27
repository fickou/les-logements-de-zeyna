import { Steps } from '../../components/Steps';
import { OwnerCallout } from '../home/OwnerCallout';

const roles = [
  ['01', 'Présenter les logements', 'Chaque annonce affiche les informations utiles : quartier, loyer, disponibilité.'],
  ['02', 'Organiser les visites', 'Zeyna fait le lien entre les étudiants et les bailleurs pour organiser les visites.'],
  ['03', 'Accompagner les bailleurs', 'Les bailleurs envoient une demande, Zeyna la vérifie puis active leur espace.'],
] as const;

const students = [
  ['Rechercher un logement', 'Filtrez par secteur, type de logement et budget.'],
  ['Envoyer une demande', 'Contactez Zeyna pour le logement qui vous intéresse.'],
  ['Être recontacté', 'Zeyna vous répond pour organiser la suite.'],
] as const;

const owners = [
  ['Envoyer une demande', 'Sans créer de compte, en quelques informations.'],
  ['Être contacté par Zeyna', 'Vos informations sont vérifiées avant l’activation.'],
  ['Publier vos logements', 'Ajoutez vos annonces depuis votre espace bailleur.'],
] as const;

export function AboutPage() {
  return (
    <div className="flex flex-col gap-10">
      <section>
        <p className="text-xs font-semibold text-neutral">À PROPOS</p>
        <h1 className="mt-3 max-w-2xl font-serif text-3xl lg:text-[42px]">
          Un logement près de l’UGB, sans complication.
        </h1>
        <p className="mt-3 max-w-2xl text-[13px] text-ink-muted">
          Les Logements de Zeyna aident les étudiants à trouver un logement près de l’UGB, et les
          bailleurs à le proposer simplement.
        </p>
        <img
          src="/images/hero-campus.jpg"
          alt="Le campus de l’UGB à Saint-Louis"
          className="mt-4 aspect-[370/180] w-full rounded-md bg-neutral-bg object-cover lg:aspect-[3/1]"
        />
      </section>
      <section>
        <p className="text-xs font-semibold text-neutral">NOTRE RÔLE</p>
        <h2 className="mt-2 font-serif text-2xl">Ce que fait Zeyna</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {roles.map(([number, title, text]) => (
            <li key={number} className="rounded-md border border-line p-4">
              <p className="font-serif text-lg">{number}</p>
              <h3 className="mt-1 text-sm font-semibold">{title}</h3>
              <p className="mt-1 text-xs text-ink-muted">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ink-muted">
          Zeyna reste votre point de contact, de la première demande jusqu’à la visite.
        </p>
      </section>
      <section>
        <p className="text-xs font-semibold text-neutral">COMMENT ÇA MARCHE</p>
        <h2 className="mt-2 font-serif text-2xl">Simple, pour les deux côtés</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-md border border-line bg-sand p-4">
            <h3 className="font-serif text-lg">Pour les étudiants</h3>
            <Steps items={students} />
          </div>
          <div className="rounded-md border border-line bg-sand p-4">
            <h3 className="font-serif text-lg">Pour les bailleurs</h3>
            <Steps items={owners} />
          </div>
        </div>
      </section>
      <OwnerCallout />
    </div>
  );
}
