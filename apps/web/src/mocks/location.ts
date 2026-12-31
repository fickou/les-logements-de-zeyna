import { HttpResponse, http } from 'msw';
import type { Rental } from '../features/student/location';
import { mockUser } from './auth';

// « nouveau… » : aucune location. « sortie… » : retenue à traiter. Sinon : location en cours.
let declared = false;
export const resetMockLocation = () => {
  declared = false;
};

function rental(user: string): Rental | null {
  if (user.startsWith('nouveau')) return null;
  return {
    reference: 'LC-0109',
    statut: user.startsWith('sortie') ? 'TERMINEE' : 'EN_COURS',
    logement: 'Chambre à Léona',
    dateDebut: '2027-02-01',
    loyerMensuel: '25000',
    prochaineEcheance: user.startsWith('sortie')
      ? null
      : {
          echeanceId: '00000000-0000-4000-8000-000000000501',
          periode: '2027-02-01',
          montant: '25000',
          beneficiaire: 'BAILLEUR',
          statut: declared ? 'A_CONFIRMER' : 'A_VENIR',
        },
    caution: { montant: '25000', dateReception: '2027-01-25' },
    contratDisponible: true,
    historique: [
      { date: '2027-01-25', libelle: 'Caution de 25 000 FCFA reçue' },
      { date: '2027-01-20', libelle: 'Demande de location acceptée' },
    ],
    retenue: user.startsWith('sortie')
      ? {
          retenueId: '00000000-0000-4000-8000-000000000502',
          montant: '3000',
          motif: 'Trou dans le mur d’une chambre.',
          statut: 'PROPOSEE',
          dateLimiteReponse: '2099-01-01',
        }
      : null,
  };
}

const base = '*/api/v1/etudiant';

export const locationHandlers = () => [
  http.get(`${base}/location`, () => HttpResponse.json({ location: rental(mockUser() ?? '') })),
  http.get(
    `${base}/location/contrat`,
    () => new HttpResponse('%PDF-1.4', { headers: { 'content-type': 'application/pdf' } }),
  ),
  http.post(`${base}/echeances/:id/declaration-paiement`, () => {
    declared = true;
    return HttpResponse.json({ statut: 'A_CONFIRMER' }, { status: 201 });
  }),
  http.post(`${base}/retenues/:id/reponse`, () => new HttpResponse(null, { status: 204 })),
];
