import { Link } from 'react-router';

/** `compact` : version de la page À propos, sans texte d’accompagnement. */
export function OwnerCallout({ compact = false }: { compact?: boolean }) {
  return (
    <section className="flex flex-col gap-4 rounded-lg bg-brand p-5 text-white md:flex-row md:items-center md:justify-between md:p-[30px] lg:px-10">
      <div>
        {compact && (
          <p className="text-xs font-semibold text-accent-light">VOUS AVEZ UN LOGEMENT À LOUER ?</p>
        )}
        <h2 className="mt-2 font-serif text-2xl lg:text-[32px]">Faites découvrir votre logement.</h2>
        {!compact && (
          <p className="mt-2 text-[13px]">
            Présentez votre bien et partagez les informations utiles aux personnes à la recherche d’un
            logement à Saint-Louis.
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2 md:items-start">
        <Link
          to="/proposer-un-logement"
          className="rounded-md bg-white px-5 py-3.5 text-center text-[13px] font-semibold text-ink"
        >
          Proposer mon logement
        </Link>
        {!compact && <p className="text-xs">Quelques informations suffisent pour commencer.</p>}
      </div>
    </section>
  );
}
