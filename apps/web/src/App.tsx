import { Route, Routes } from 'react-router';
import { PublicLayout } from './components/layout/PublicLayout';
import { AboutPage } from './pages/about/AboutPage';
import { ContactPage } from './pages/contact/ContactPage';
import { HomePage } from './pages/home/HomePage';
import { ListingPage } from './pages/listing/ListingPage';
import { VisitSentPage } from './pages/listing/VisitSentPage';
import { ListingsPage } from './pages/listings/ListingsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OwnerPage } from './pages/owner/OwnerPage';
import { PlaceholderPage } from './pages/PlaceholderPage';

const pages = [
  ['/logements/:annonceId/location', 'Demander ce logement en location'],
  ['/connexion', 'Se connecter'],
] as const;

export function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/a-propos" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/proposer-un-logement" element={<OwnerPage />} />
        <Route path="/logements" element={<ListingsPage />} />
        <Route path="/logements/:annonceId" element={<ListingPage />} />
        <Route path="/visite/envoyee" element={<VisitSentPage />} />
        {pages.map(([path, title]) => (
          <Route key={path} path={path} element={<PlaceholderPage title={title} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
