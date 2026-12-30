import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { mainLinks, studentLinks } from '../../navigation';
import { AccountActions } from './AccountActions';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

/** `inverse` : en-tête posé sur une image sombre (accueil). */
export function SiteHeader({ tone = 'light' }: { tone?: 'light' | 'inverse' }) {
  const [open, setOpen] = useState(false);
  const links = useLocation().pathname.startsWith('/mon-espace') ? studentLinks : mainLinks;
  const text = tone === 'inverse' ? 'text-white' : 'text-ink';

  return (
    <header className={`px-[22px] py-4 md:px-6 lg:px-20 ${text}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link to="/" aria-label="Les Logements de Zeyna, accueil">
          <Logo tone={tone} />
        </Link>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex gap-6 text-sm font-medium lg:gap-8">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className="py-2 aria-[current=page]:font-semibold"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden gap-2 md:flex">
          <AccountActions className="rounded-md border border-line bg-white px-4 py-2.5 text-[13px] font-semibold text-ink" />
        </div>

        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          className="min-h-11 text-[13px] font-semibold md:hidden"
        >
          Menu
        </button>
      </div>
      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </header>
  );
}
