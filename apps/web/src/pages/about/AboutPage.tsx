import { PageHeading } from '../../components/PageHeading';
import { Steps } from '../../components/Steps';
import { OwnerCallout } from '../home/OwnerCallout';

const roles = [
  ['01', 'Présenter les logements', 'Chaque annonce affiche les informations utiles : quartier, loyer, disponibilité.'],
  ['02', 'Organiser les visites', 'Zeyna met en relation les étudiants et les bailleurs pour organiser les visites.'],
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

const eyebrow = 'text-xs font-semibold tracking-wide text-neutral';
const title = 'mt-4 font-serif text-2xl lg:text-[32px]';

export function AboutPage() {
  return (
    <div className="flex flex-col gap-10 lg:gap-14">
      <section>
        <PageHeading
          eyebrow="À PROPOS"
          title="Un logement près de l’UGB, sans complication."
          intro="Les Logements de Zeyna aident les étudiants à trouver un logement près de l’UGB, et les bailleurs à le proposer simplement."
        />
        <img
          src="/images/hero-campus.jpg"
          alt="Le campus de l’UGB à Saint-Louis"
          className="mt-6 aspect-[346/180] w-full rounded-lg bg-neutral-bg object-cover lg:mt-12 lg:aspect-[1280/300]"
        />
      </section>
      <section>
        <p className={eyebrow}>NOTRE RÔLE</p>
        <h2 className={title}>Ce que fait Zeyna</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-3 md:gap-6">
          {roles.map(([number, name, text]) => (
            <li key={number} className="rounded-lg border border-line p-5 lg:p-7">
              <p className="font-serif text-[28px] text-neutral">{number}</p>
              <h3 className="mt-3 text-base font-semibold lg:text-lg">{name}</h3>
              <p className="mt-3 text-[13px] text-ink-muted">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-7 text-xs text-ink-muted">
          Zeyna reste votre point de contact, de la première demande jusqu’à la visite.
        </p>
      </section>
      <section>
        <p className={eyebrow}>COMMENT ÇA MARCHE</p>
        <h2 className={title}>Simple, pour les deux côtés</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
          {(
            [
              ['Pour les étudiants', students],
              ['Pour les bailleurs', owners],
            ] as const
          ).map(([name, steps]) => (
            <div key={name} className="rounded-lg border border-line bg-subtle p-5 lg:p-8">
              <h3 className="font-serif text-xl lg:text-2xl">{name}</h3>
              <Steps items={steps} />
            </div>
          ))}
        </div>
      </section>
      <OwnerCallout compact />
    </div>
  );
}
