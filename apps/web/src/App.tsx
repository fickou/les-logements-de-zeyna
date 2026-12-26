// Structure seulement : les écrans métier commencent après T1.
export function App() {
  return (
    <main className="mx-auto max-w-xl p-6 font-sans text-ink">
      <p className="text-sm text-accent">LES LOGEMENTS DE</p>
      <h1 className="font-serif text-3xl text-brand">Zeyna</h1>
      <p className="mt-4 text-ink-muted">
        Socle prêt. Mode API : {import.meta.env.VITE_API_MODE ?? 'http'}
      </p>
    </main>
  );
}
