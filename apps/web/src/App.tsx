import { Navigate, Route, Routes } from 'react-router';
import { PublicLayout } from './components/layout/PublicLayout';
import { AboutPage } from './pages/about/AboutPage';
import { ActivationPage } from './pages/auth/ActivationPage';
import { AttachRequestPage } from './pages/auth/AttachRequestPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { LoginPage } from './pages/auth/LoginPage';
import { NewPasswordPage } from './pages/auth/NewPasswordPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ContactPage } from './pages/contact/ContactPage';
import { HomePage } from './pages/home/HomePage';
import { ListingPage } from './pages/listing/ListingPage';
import { VisitSentPage } from './pages/listing/VisitSentPage';
import { ListingsPage } from './pages/listings/ListingsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OwnerPage } from './pages/owner/OwnerPage';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { ProfilePage } from './pages/student/ProfilePage';
import { RentalPage } from './pages/student/RentalPage';
import { RentalRequestPage } from './pages/student/RentalRequestPage';
import { RentalSentPage } from './pages/student/RentalSentPage';
import { RequireStudent } from './pages/student/RequireStudent';
import { VisitPage } from './pages/student/VisitPage';
import { VisitsPage } from './pages/student/VisitsPage';

const pages = [
  ['/bailleur', 'Espace bailleur'],
  ['/admin', 'Administration'],
] as const;

export function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/a-propos" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/connexion" element={<LoginPage />} />
        <Route path="/inscription" element={<RegisterPage />} />
        <Route path="/activation" element={<ActivationPage />} />
        <Route path="/mon-espace/rattachement" element={<AttachRequestPage />} />
        <Route element={<RequireStudent />}>
          <Route path="/mon-espace" element={<Navigate to="/mon-espace/demandes" replace />} />
          <Route path="/mon-espace/demandes" element={<VisitsPage />} />
          <Route path="/mon-espace/demandes-location/envoyee" element={<RentalSentPage />} />
          <Route path="/mon-espace/demandes/:demandeVisiteId" element={<VisitPage />} />
          <Route path="/mon-espace/profil" element={<ProfilePage />} />
          <Route path="/mon-espace/location" element={<RentalPage />} />
        </Route>
        <Route path="/mot-de-passe-oublie" element={<ForgotPasswordPage />} />
        <Route path="/mot-de-passe-oublie/nouveau" element={<NewPasswordPage />} />
        <Route path="/proposer-un-logement" element={<OwnerPage />} />
        <Route path="/logements" element={<ListingsPage />} />
        <Route path="/logements/:annonceId" element={<ListingPage />} />
        <Route path="/logements/:annonceId/location" element={<RentalRequestPage />} />
        <Route path="/visite/envoyee" element={<VisitSentPage />} />
        {pages.map(([path, title]) => (
          <Route key={path} path={path} element={<PlaceholderPage title={title} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
