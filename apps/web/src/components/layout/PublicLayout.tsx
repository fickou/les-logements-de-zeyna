import { Outlet, useLocation } from 'react-router';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

export function PublicLayout() {
  // Sur l’accueil, l’en-tête est posé sur la bannière, qui occupe toute la largeur.
  const home = useLocation().pathname === '/';

  return (
    <div className="flex min-h-dvh flex-col font-sans text-ink">
      {home ? (
        <div className="absolute inset-x-0 top-0 z-10">
          <SiteHeader tone="inverse" />
        </div>
      ) : (
        <SiteHeader />
      )}
      <main className={home ? 'flex-1' : 'flex-1 px-[22px] py-6 md:px-6 lg:px-20'}>
        {home ? (
          <Outlet />
        ) : (
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
