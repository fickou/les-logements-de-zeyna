import { Link } from 'react-router';
import { VerifiedBadge } from '../../components/VerifiedBadge';
import { availability } from './availability';
import { formatFcfa, type Listing } from './listings';

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="relative overflow-hidden rounded-md border border-line">
      <img
        src={listing.photoPrincipale.href}
        alt=""
        loading="lazy"
        className="aspect-[370/178] w-full bg-neutral-bg object-cover"
      />
      <div className="flex flex-col gap-2 p-4">
        <VerifiedBadge label="Vérifié par Zeyna" />
        <h3 className="text-lg font-semibold">
          {/* Le lien couvre toute la carte. */}
          <Link to={`/logements/${listing.annonceId}`} className="after:absolute after:inset-0">
            {listing.titre}
          </Link>
        </h3>
        <p className="text-[13px] text-ink-muted">{listing.quartier} · Saint-Louis</p>
        <p className="text-sm font-semibold">{formatFcfa(listing.loyerMensuelAffiche)} / mois</p>
        {/* Le contrat donne une distance, pas un temps de marche. */}
        <p className="text-[13px] text-ink-muted">
          {listing.estMeuble ? 'Meublé' : 'Non meublé'} · {listing.distanceUgb} km de l’UGB
        </p>
        <p className="text-[13px] text-ink-muted">{availability(listing.disponibleAPartirDu)}</p>
      </div>
    </article>
  );
}
