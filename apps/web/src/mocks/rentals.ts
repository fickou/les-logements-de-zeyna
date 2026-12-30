import { HttpResponse, http } from 'msw';
import type { RentalApplication, RentalRequest } from '../features/student/rentals';

let applications: RentalApplication[] = [];
export const resetMockRentals = () => {
  applications = [];
};

const base = '*/api/v1/etudiant/demandes-location';
const done = () => new HttpResponse(null, { status: 204 });

export const rentalHandlers = () => [
  http.post('*/api/v1/demandes-location', async ({ request }) => {
    const body = (await request.json()) as RentalRequest;
    const application: RentalApplication = {
      id: '00000000-0000-4000-8000-000000000401',
      reference: 'LC-0108',
      statut: 'SOUMISE',
      logement: 'Studio meublé à Sanar',
      dateEntreeSouhaitee: body.dateEntreeSouhaitee,
      dateDepot: '2026-12-30T10:00:00Z',
    };
    applications = [application];
    return HttpResponse.json(
      {
        demandeLocationId: application.id,
        referenceDossier: application.reference,
        dateDepot: application.dateDepot,
        statut: application.statut,
      },
      { status: 201 },
    );
  }),
  http.get(base, () =>
    HttpResponse.json({ items: applications, page: 1, total: applications.length }),
  ),
  http.post(`${base}/:id/annulation`, () => {
    applications = applications.map((item) => ({ ...item, statut: 'ANNULEE' }));
    return done();
  }),
  http.post(`${base}/:id/complement`, () => done()),
];
