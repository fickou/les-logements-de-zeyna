import type { VisitStatus } from './visits';

type Tone = 'info' | 'warning' | 'success' | 'neutral' | 'error';

export const visitStatus: Record<VisitStatus, { label: string; tone: Tone; note: string }> = {
  NOUVELLE: { label: 'Envoyée', tone: 'info', note: 'Zeyna va étudier votre demande.' },
  EN_VERIFICATION: { label: 'En cours d’examen', tone: 'info', note: 'Zeyna étudie votre demande.' },
  ATTENTE_BAILLEUR: {
    label: 'Toujours en attente',
    tone: 'warning',
    note: 'Le bailleur n’a pas encore répondu. Nous revenons vers vous.',
  },
  ATTENTE_ETUDIANT: {
    label: 'Créneau proposé',
    tone: 'info',
    note: 'Des créneaux de visite vous sont proposés. Choisissez celui qui vous convient.',
  },
  CRENEAU_A_CONVENIR: {
    label: 'Autre moment demandé',
    tone: 'warning',
    note: 'Zeyna cherche un autre moment avec le bailleur.',
  },
  PLANIFIEE: { label: 'Créneau confirmé', tone: 'success', note: 'Votre visite est confirmée.' },
  EFFECTUEE: {
    label: 'Visite effectuée',
    tone: 'success',
    note: 'La visite a eu lieu. Ce logement vous a plu ?',
  },
  CLOTUREE: { label: 'Clôturée', tone: 'neutral', note: 'Cette demande est terminée.' },
  ANNULEE: { label: 'Annulée', tone: 'neutral', note: 'Cette demande a été annulée.' },
  REFUSEE: { label: 'Refusée', tone: 'error', note: 'Zeyna n’a pas pu donner suite.' },
  LOGEMENT_INDISPONIBLE: {
    label: 'Logement indisponible',
    tone: 'error',
    note: 'Ce logement n’est plus disponible.',
  },
};

export const toneClass: Record<Tone, string> = {
  info: 'bg-neutral-bg text-brand',
  warning: 'bg-warning-bg text-warning',
  success: 'bg-success-bg text-success',
  neutral: 'bg-neutral-bg text-neutral',
  error: 'bg-error-bg text-error',
};

const finished: VisitStatus[] = [
  'EFFECTUEE',
  'CLOTUREE',
  'ANNULEE',
  'REFUSEE',
  'LOGEMENT_INDISPONIBLE',
];
export const isFinished = (status: VisitStatus) => finished.includes(status);
