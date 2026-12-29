const steps = [
  ['1. Zeyna vérifie', 'Photos, informations, adresse et visite sur place avant la publication.'],
  ['2. Zeyna organise la visite', 'Vous envoyez votre demande, Zeyna vous propose des créneaux.'],
  ['3. Zeyna suit la location', 'Demande, contrat et caution : vous savez où vous en êtes.'],
] as const;

export function HowItWorks() {
  return (
    <ul className="grid gap-6 pb-10 md:grid-cols-3 md:gap-12 lg:gap-28">
      {steps.map(([title, text]) => (
        <li key={title}>
          <h2 className="font-serif text-xl">{title}</h2>
          <p className="mt-2 text-[13px] text-ink-muted">{text}</p>
        </li>
      ))}
    </ul>
  );
}
