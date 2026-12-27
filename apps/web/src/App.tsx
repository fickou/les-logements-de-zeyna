import { Route, Routes } from 'react-router';
import { PublicLayout } from './components/layout/PublicLayout';
import { HomePage } from './pages/home/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlaceholderPage } from './pages/PlaceholderPage';

const pages = [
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
        <Route index element={<HomePage />} />
        {pages.map(([path, title]) => (
          <Route key={path} path={path} element={<PlaceholderPage title={title} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
