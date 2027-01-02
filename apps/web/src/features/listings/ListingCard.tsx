import { Link } from 'react-router';
import { VerifiedBadge } from '../../components/VerifiedBadge';
import { availability } from './availability';
import { formatFcfa, type Listing } from './listings';

export function ListingCard({ listing }: { listing: Listing }) {
  const muted = 'text-[13px] text-ink-muted';
  return (
    <article className="relative flex flex-col gap-1">
      <div className="relative mb-2">
        <img
          src={listing.photoPrincipale.href}
          alt=""
          loading="lazy"
          className="aspect-[370/260] w-full rounded-[14px] bg-chip object-cover"
        />
        <div className="absolute top-3 left-3 flex">
          <VerifiedBadge label="Vérifié par Zeyna" />
        </div>
      </div>
      <h3 className="text-lg font-semibold">
        {/* Le lien couvre toute la carte. */}
        <Link to={`/logements/${listing.annonceId}`} className="after:absolute after:inset-0">
          {listing.titre}
        </Link>
      </h3>
      <p className={muted}>{listing.quartier} · Saint-Louis</p>
      <p className="text-sm font-semibold">{formatFcfa(listing.loyerMensuelAffiche)} / mois</p>
      {/* Le contrat donne une distance, pas un temps de marche. */}
      <p className={muted}>
        {listing.estMeuble ? 'Meublé' : 'Non meublé'} · {listing.distanceUgb} km de l’UGB
      </p>
      <p className={muted}>{availability(listing.disponibleAPartirDu)}</p>
    </article>
  );
}
