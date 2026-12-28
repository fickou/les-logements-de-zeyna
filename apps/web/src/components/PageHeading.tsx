/** Surtitre, titre et introduction des pages publiques. */
export function PageHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="lg:pt-12">
      <p className="text-xs font-semibold tracking-wide text-neutral">{eyebrow}</p>
      <h1 className="mt-4 max-w-[760px] font-serif text-3xl leading-tight lg:text-[52px] lg:leading-[1.15]">
        {title}
      </h1>
      <p className="mt-4 max-w-[760px] text-[13px] text-ink-secondary lg:text-base">{intro}</p>
    </div>
  );
}
