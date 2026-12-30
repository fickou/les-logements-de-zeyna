import { Navigate, Outlet, useLocation } from 'react-router';
import { homeFor, useSession } from '../../features/auth/auth';

/** Confort d’affichage seulement : l’API contrôle chaque accès. */
export function RequireStudent() {
  const { data: session, isPending } = useSession();
  const { pathname } = useLocation();

  if (isPending) return <p role="status">Chargement…</p>;
  if (!session) return <Navigate to="/connexion" state={{ next: pathname }} replace />;
  if (session.profilActif !== 'ETUDIANT') return <Navigate to={homeFor(session)} replace />;
  return <Outlet />;
}
