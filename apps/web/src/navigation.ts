export const mainLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/logements', label: 'Logements' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
] as const;

export const footerLinks = [
  { to: '/logements', label: 'Logements' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/proposer-un-logement', label: 'Proposer un logement' },
  { to: '/contact', label: 'Contact' },
] as const;

export const studentLinks = [
  { to: '/logements', label: 'Logements' },
  { to: '/mon-espace/demandes', label: 'Mes demandes' },
  { to: '/mon-espace/location', label: 'Ma location' },
  { to: '/mon-espace/profil', label: 'Profil' },
] as const;
