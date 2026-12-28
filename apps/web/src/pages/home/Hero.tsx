import { Link } from 'react-router';
import { SearchForm } from './SearchForm';

export function Hero() {
  return (
    <section
      className="bg-brand bg-cover bg-center px-[22px] pt-24 pb-5 text-white md:px-6 md:pb-10 lg:min-h-[690px] lg:px-20 lg:pb-32"
      style={{
        // Sans l’image, le fond bleu reste lisible.
        backgroundImage:
          'linear-gradient(rgb(31 58 95 / 0.6), rgb(31 58 95 / 0.6)), url(/images/hero-campus.jpg)',
      }}
    >
      <div className="mx-auto max-w-7xl">
        <p className="mt-6 text-xs font-bold text-accent-light">SAINT-LOUIS · ENVIRONS DE L’UGB</p>
        <h1 className="mt-4 max-w-3xl font-serif text-[34px] leading-tight md:text-[42px] lg:text-[52px]">
          Un logement où se sentir chez soi, près de l’UGB.
        </h1>
        <p className="mt-4 max-w-2xl text-[13px] md:text-sm lg:text-base">
          Chambre, studio ou appartement : découvrez des logements à Saint-Louis et trouvez celui
          qui correspond à votre quotidien.
        </p>
        <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
          <Link
            to="/logements"
            className="rounded-md bg-white px-9 py-3.5 text-center text-[13px] font-semibold text-ink"
          >
            Voir les logements
          </Link>
          <Link to="/proposer-un-logement" className="text-xs font-semibold">
            Vous avez un logement à louer ? Proposez-le.
          </Link>
        </div>
        <div className="mt-6 max-w-[1180px]">
          <SearchForm />
        </div>
      </div>
    </section>
  );
}
