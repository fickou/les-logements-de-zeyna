import { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { mainLinks, studentLinks } from '../../navigation';
import { AccountActions } from './AccountActions';
import { Logo } from './Logo';

// L’élément <dialog> modal retient le focus et se ferme avec la touche Échap.
export function MobileMenu({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const links = useLocation().pathname.startsWith('/mon-espace') ? studentLinks : mainLinks;

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label="Menu principal"
      onClose={onClose}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-white px-[22px] pb-8 text-ink md:hidden"
    >
      <div className="flex items-center justify-between py-4">
        <Logo />
        <button type="button" onClick={onClose} className="min-h-11 text-[13px] font-semibold">
          Fermer
        </button>
      </div>
      <nav aria-label="Navigation principale">
        <ul>
          {links.map((link) => (
            <li key={link.to} className="border-b border-line">
              <NavLink
                to={link.to}
                end={link.to === '/'}
                onClick={onClose}
                className="flex justify-between py-4 font-serif text-xl aria-[current=page]:text-brand"
              >
                {link.label}
                <span aria-hidden="true">→</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-6 flex flex-col gap-3 text-center text-[13px] font-semibold">
        <AccountActions onNavigate={onClose} className="rounded-md border border-line py-3" />
        <Link
          to="/proposer-un-logement"
          onClick={onClose}
          className="rounded-md bg-brand py-3 text-white"
        >
          Proposer mon logement
        </Link>
      </div>
    </dialog>
  );
}
