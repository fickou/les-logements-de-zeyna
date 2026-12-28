import { Link } from 'react-router';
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

  if (!session) {
    return (
      <Link to="/connexion" onClick={onNavigate} className={className}>
        Se connecter
      </Link>
    );
  }
  return (
    <>
      <Link to={homeFor(session)} onClick={onNavigate} className={className}>
        Mon espace
      </Link>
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
