import { Outlet } from 'react-router';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

export function PublicLayout() {
  return (
    <div className="flex min-h-dvh flex-col font-sans text-ink">
      <SiteHeader />
      <main className="flex-1 px-[22px] py-6 md:px-6 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <Outlet />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
