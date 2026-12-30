import { Link, useLocation } from 'react-router';
import { homeFor, useLogout, useSession } from '../../features/auth/auth';

/** Connexion, ou accès à l’espace et déconnexion. */
export function AccountActions({
  className,
  onNavigate,
}: {
  className: string;
  onNavigate?: () => void;
}) {
  const { data: session } = useSession();
  const logout = useLogout();
  // Sur la page de connexion, le bouton propose l’inscription.
  const { pathname } = useLocation();
  const onLogin = pathname === '/connexion';
  const inStudentSpace = pathname.startsWith('/mon-espace');

  if (!session) {
    return (
      <Link
        to={onLogin ? '/inscription' : '/connexion'}
        onClick={onNavigate}
        className={className}
      >
        {onLogin ? 'S’inscrire' : 'Se connecter'}
      </Link>
    );
  }
  return (
    <>
      {!inStudentSpace && (
        <Link to={homeFor(session)} onClick={onNavigate} className={className}>
          Mon espace
        </Link>
      )}
      <button
        type="button"
        disabled={logout.isPending}
        onClick={() => logout.mutate()}
        className={className}
      >
        Se déconnecter
      </button>
    </>
  );
}
