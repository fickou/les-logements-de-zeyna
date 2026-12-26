/** Page en attente de son étape de développement. */
export function PlaceholderPage({ title }: { title: string }) {
  return (
    <>
      <h1 className="font-serif text-3xl text-brand">{title}</h1>
      <p className="mt-3 text-ink-muted">Cette page sera développée dans une prochaine étape.</p>
    </>
  );
}
