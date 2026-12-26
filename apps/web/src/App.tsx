import { Route, Routes } from 'react-router';
import { PublicLayout } from './components/layout/PublicLayout';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlaceholderPage } from './pages/PlaceholderPage';

const pages = [
  ['/', 'Accueil'],
  ['/logements', 'Logements'],
  ['/a-propos', 'À propos'],
  ['/contact', 'Contact'],
  ['/proposer-un-logement', 'Proposer mon logement'],
  ['/connexion', 'Se connecter'],
] as const;

export function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        {pages.map(([path, title]) => (
          <Route key={path} path={path} element={<PlaceholderPage title={title} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
