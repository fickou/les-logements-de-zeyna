import type { Listing, ListingPage } from '../features/listings/listings';

export const placeholderPhoto =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 370 178"><rect width="370" height="178" fill="#ece4d6"/><path d="M160 92l25-20 25 20v26h-50z" fill="#8f8575"/></svg>';

function listing(
  number: number,
  titre: string,
  typeLogement: string,
  quartier: string,
  loyer: string,
): Listing {
  const id = `00000000-0000-4000-8000-00000000000${number}`;
  return {
    annonceId: id,
    titre,
    typeLogement,
    estMeuble: true,
    surface: 18,
    nombrePieces: 1,
    quartier,
    distanceUgb: 1,
    disponibleAPartirDu: '2027-01-04',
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
    listing(1, 'Studio meublé à Sanar', 'STUDIO', 'Sanar', '60000'),
    listing(2, 'Chambre à proximité de l’UGB', 'CHAMBRE', 'Sanar', '35000'),
    listing(3, 'Appartement deux pièces', 'APPARTEMENT', 'Boudiouck', '85000'),
  ],
  pagination: { page: 1, pageSize: 12, totalItems: 3, totalPages: 1 },
};
