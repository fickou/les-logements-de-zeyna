import type { ListingQuery } from '../../features/listings/listings';

/** Lit les critères de l’adresse et écarte les valeurs mal formées. */
export function readFilters(params: URLSearchParams): ListingQuery {
  const filters: ListingQuery = {};
  const quartier = params.get('quartier')?.trim();
  const typeLogement = params.get('typeLogement');
  const budgetMax = params.get('budgetMax');
  const disponibleAu = params.get('disponibleAu');
  const page = Number(params.get('page'));

  if (quartier) filters.quartier = quartier;
  if (typeLogement) filters.typeLogement = typeLogement;
  if (budgetMax && /^\d+$/.test(budgetMax)) filters.budgetMax = budgetMax;
  if (disponibleAu && /^\d{4}-\d{2}-\d{2}$/.test(disponibleAu)) {
    filters.disponibleAu = disponibleAu;
  }
  if (Number.isInteger(page) && page > 1) filters.page = page;
  return filters;
}
