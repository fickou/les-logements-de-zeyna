import { describe, expect, it } from 'vitest';
import { availability } from './availability';

describe('disponibilité', () => {
  it('distingue un logement libre d’un logement bientôt libre', () => {
    expect(availability('2026-12-01', '2026-12-29')).toBe('Disponible maintenant');
    expect(availability('2027-01-01', '2026-12-29')).toBe('Disponible dès le 1er janvier');
  });
});
