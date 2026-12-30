import { HttpResponse, http } from 'msw';
import type { VisitDetail, VisitStatus } from '../features/student/visits';

// Trois demandes de la maquette, modifiables pendant l’onglet.
const photo = (number: number) => `/api/v1/public/annonces/${number}/photos/${number}`;

function demo(
  number: number,
  reference: string,
  statut: VisitStatus,
  titre: string,
): VisitDetail {
  const id = `00000000-0000-4000-8000-0000000001${String(number).padStart(2, '0')}`;
  return {
    demandeVisiteId: id,
    referenceDemande: reference,
    dateSoumission: '2026-12-03T10:00:00Z',
    statut,
    annonce: {
      annonceId: `00000000-0000-4000-8000-00000000000${number}`,
      titre,
      quartier: 'Sanar',
      photoPrincipaleHref: photo(number),
    },
    messageInitial: 'Bonjour, je souhaite visiter le logement cette semaine.',
    creneaux:
      statut === 'ATTENTE_ETUDIANT'
        ? [10, 11].map((day) => ({
            creneauId: `00000000-0000-4000-8000-0000000002${day}`,
            debut: `2027-01-${day}T10:00:00Z`,
            fin: `2027-01-${day}T12:00:00Z`,
            etat: 'PROPOSE' as const,
            estSelectionnable: true,
          }))
        : [],
    historique: [{ date: '2026-12-03T10:00:00Z', libelle: 'Demande envoyée' }],
    echanges: [],
    avis: null,
  };
}

const initial = () => [
  demo(1, 'ZY-0412', 'ATTENTE_ETUDIANT', 'Studio meublé à Sanar'),
  demo(2, 'ZY-0409', 'ATTENTE_BAILLEUR', 'Chambre à proximité de l’UGB'),
  demo(3, 'ZY-0398', 'EFFECTUEE', 'Appartement deux pièces'),
];
let visits = initial();
export const resetMockVisits = () => {
  visits = initial();
};

const base = '*/api/v1/etudiant/demandes-visite';
const find = (id: unknown) => visits.find((visit) => visit.demandeVisiteId === id);
const missing = () => new HttpResponse(null, { status: 404 });

function change(id: unknown, statut: VisitStatus) {
  const visit = find(id);
  if (!visit) return missing();
  visit.statut = statut;
  return HttpResponse.json({ demandeVisiteId: visit.demandeVisiteId, statut });
}

export const visitHandlers = () => [
  http.get(base, () =>
    HttpResponse.json({
      items: visits,
      pagination: { page: 1, pageSize: 12, totalItems: visits.length, totalPages: 1 },
    }),
  ),
  http.get(`${base}/:id`, ({ params }) => {
    const visit = find(params.id);
    return visit ? HttpResponse.json(visit) : missing();
  }),
  http.post(`${base}/:id/choix-creneau`, ({ params }) => change(params.id, 'PLANIFIEE')),
  http.post(`${base}/:id/autre-moment`, ({ params }) => change(params.id, 'CRENEAU_A_CONVENIR')),
  http.post(`${base}/:id/annulation`, ({ params }) => change(params.id, 'ANNULEE')),
  http.post(`${base}/:id/demande-annulation`, ({ params }) => change(params.id, 'PLANIFIEE')),
  http.post(`${base}/:id/avis`, async ({ params, request }) => {
    const visit = find(params.id);
    if (!visit) return missing();
    const review = (await request.json()) as { reponseInteret: 'INTERESSE' | 'PAS_INTERESSE' };
    visit.avis = {
      avisId: '00000000-0000-4000-8000-000000000301',
      dateSoumission: '2026-12-30T10:00:00Z',
      ...review,
    };
    return HttpResponse.json(visit.avis, { status: 201 });
  }),
];
