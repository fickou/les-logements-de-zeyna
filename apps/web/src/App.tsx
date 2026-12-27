import { Route, Routes } from 'react-router';
import { PublicLayout } from './components/layout/PublicLayout';
import { HomePage } from './pages/home/HomePage';
import { ListingsPage } from './pages/listings/ListingsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlaceholderPage } from './pages/PlaceholderPage';

const pages = [
  ['/logements/:annonceId', 'Fiche logement'],
  ['/a-propos', 'À propos'],
  ['/contact', 'Contact'],
  ['/proposer-un-logement', 'Proposer mon logement'],
  ['/connexion', 'Se connecter'],
] as const;

export function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/logements" element={<ListingsPage />} />
        {pages.map(([path, title]) => (
          <Route key={path} path={path} element={<PlaceholderPage title={title} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
