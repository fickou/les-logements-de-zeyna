import type { ListingDetail } from '../features/listings/detail';
import type { Listing, ListingPage } from '../features/listings/listings';

export const placeholderPhoto =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 370 178"><rect width="370" height="178" fill="#ece4d6"/><path d="M160 92l25-20 25 20v26h-50z" fill="#8f8575"/></svg>';

function listing(
  number: number,
  titre: string,
  typeLogement: string,
  quartier: string,
  loyer: string,
  extra: Pick<Listing, 'estMeuble' | 'distanceUgb' | 'disponibleAPartirDu'>,
): Listing {
  const id = `00000000-0000-4000-8000-00000000000${number}`;
  return {
    annonceId: id,
    titre,
    typeLogement,
    surface: 18,
    nombrePieces: 1,
    quartier,
    ...extra,
    loyerMensuelAffiche: loyer,
    cautionTotaleAffichee: loyer,
    photoPrincipale: {
      photoId: id,
      ordrePresentation: 1,
      estPrincipale: true,
      href: `/api/v1/public/annonces/${id}/photos/${id}`,
    },
  };
}

// Mêmes logements que la maquette. Le typage suit le contrat.
export const demoListings: ListingPage = {
  items: [
    listing(1, 'Studio meublé à Sanar', 'STUDIO', 'Sanar', '60000', {
      estMeuble: true,
      distanceUgb: 0.6,
      disponibleAPartirDu: '2027-01-01',
    }),
    listing(2, 'Chambre à proximité de l’UGB', 'CHAMBRE', 'Sanar', '35000', {
      estMeuble: true,
      distanceUgb: 0.4,
      disponibleAPartirDu: '2026-12-01',
    }),
    listing(3, 'Appartement deux pièces', 'APPARTEMENT', 'Boudiouck', '85000', {
      estMeuble: false,
      distanceUgb: 1.2,
      disponibleAPartirDu: '2027-01-05',
    }),
  ],
  pagination: { page: 1, pageSize: 12, totalItems: 3, totalPages: 1 },
};

/** Filtre les données de démonstration comme le ferait l’API. */
export function filterListings(params: URLSearchParams): ListingPage {
  const zone = params.get('quartier')?.toLowerCase();
  const type = params.get('typeLogement');
  const budget = params.get('budgetMax');
  const date = params.get('disponibleAu');
  const page = Number(params.get('page') ?? 1);
  const pageSize = Number(params.get('pageSize') ?? 12);
  const found = demoListings.items.filter(
    (item) =>
      (!zone || item.quartier.toLowerCase().includes(zone)) &&
      (!type || item.typeLogement === type) &&
      (!budget || Number(item.loyerMensuelAffiche) <= Number(budget)) &&
      (!date || item.disponibleAPartirDu <= date),
  );
  return {
    items: found.slice((page - 1) * pageSize, page * pageSize),
    pagination: {
      page,
      pageSize,
      totalItems: found.length,
      totalPages: Math.ceil(found.length / pageSize),
    },
  };
}

export function findListing(annonceId: string): ListingDetail | undefined {
  const found = demoListings.items.find((item) => item.annonceId === annonceId);
  if (!found) return undefined;
  return {
    ...found,
    description:
      'Ce studio lumineux dispose d’un espace nuit, d’un coin cuisine équipé et d’une salle d’eau privative.',
    adresseRepere: 'À quelques minutes de l’UGB',
    charges: 'Eau et électricité incluses',
    dureeMinimaleMois: 6,
    equipementsCaracteristiques: {
      'Studio meublé': true,
      'Coin cuisine équipé': true,
      'Salle d’eau privative': true,
      'Accès sécurisé': true,
    },
    photos: [1, 2, 3].map((number) => ({
      photoId: `${found.annonceId}-${number}`,
      ordrePresentation: number,
      estPrincipale: number === 1,
      href: `/api/v1/public/annonces/${found.annonceId}/photos/${number}`,
    })),
  };
}
