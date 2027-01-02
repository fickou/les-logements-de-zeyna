import type { FormEvent, ReactNode } from 'react';

export function AuthCard({
  title,
  intro,
  notice,
  onSubmit,
  children,
  footer,
}: {
  title: string;
  intro: string;
  notice?: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-10">
      {/* Image au-dessus sur mobile, à gauche sur ordinateur. */}
      <div className="flex flex-col overflow-hidden rounded-lg bg-brand text-white">
        <img
          src="/images/auth-chambre.jpg"
          alt=""
          className="h-20 w-full flex-none bg-neutral-bg object-cover lg:h-auto lg:min-h-[320px] lg:flex-1"
        />
        <div className="p-4 lg:p-7">
          <p className="text-sm font-semibold lg:font-serif lg:text-[26px] lg:font-normal">
            Votre prochain espace
            <br className="hidden lg:block" /> commence ici.
          </p>
          <p className="mt-2 hidden text-xs lg:block">
            Toutes vos démarches de logement, réunies au même endroit.
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-line bg-subtle p-5 lg:p-8">
        {notice && (
          <p role="status" className="mb-3 rounded-md bg-success-bg p-3 text-[13px] text-success">
            {notice}
          </p>
        )}
        <form noValidate onSubmit={onSubmit} className="flex flex-col gap-3">
          <h1 className="font-serif text-2xl">{title}</h1>
          <p className="text-[13px] text-ink-muted">{intro}</p>
          {children}
        </form>
        <p className="mt-4 text-center text-[13px] text-ink-muted">{footer}</p>
      </div>
    </div>
  );
}
