import { Link } from 'react-router';
import { footerLinks } from '../../navigation';
import { Logo } from './Logo';

export function SiteFooter() {
  return (
    <footer className="px-[22px] py-7 md:px-6 lg:px-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-[18px] md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="text-xs text-ink-muted">Trouvez votre espace. Construisez votre avenir.</p>
        </div>
        <nav aria-label="Liens de pied de page">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-xs font-medium">
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
