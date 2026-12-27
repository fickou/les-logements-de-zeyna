import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <>
      <h1 className="font-serif text-3xl text-brand">Page introuvable.</h1>
      <Link to="/" className="mt-4 inline-block font-semibold underline">
        Retour à l’accueil
      </Link>
    </>
  );
}
