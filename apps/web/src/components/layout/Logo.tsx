type Tone = 'light' | 'inverse';

// Tracés repris du composant « Logo » de la maquette.
export function Logo({ tone = 'light' }: { tone?: Tone }) {
  const inverse = tone === 'inverse';
  return (
    <span className="inline-flex items-center gap-2">
      <svg aria-hidden="true" viewBox="6 6 32 36" className="h-10 w-9" fill="none">
        <path
          d="M7.48 18.72 22 8.6l14.52 10.12"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={inverse ? 'stroke-accent-light' : 'stroke-accent'}
        />
        <path
          d="M13.64 23.56h16.72L13.64 38.52h16.72"
          strokeWidth="4.84"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={inverse ? 'stroke-sand' : 'stroke-brand'}
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[10px] font-semibold tracking-[0.12em] ${inverse ? 'text-accent-light' : 'text-accent'}`}
        >
          LES LOGEMENTS DE
        </span>
        <span className={`font-serif text-[26px] ${inverse ? 'text-white' : 'text-brand'}`}>
          Zeyna
        </span>
      </span>
    </span>
  );
}
