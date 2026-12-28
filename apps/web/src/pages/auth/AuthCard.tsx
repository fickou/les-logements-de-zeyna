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
    <div className="mx-auto max-w-md">
      {notice && (
        <p role="status" className="mb-3 rounded-md bg-success-bg p-3 text-[13px] text-success">
          {notice}
        </p>
      )}
      <form
        noValidate
        onSubmit={onSubmit}
        className="flex flex-col gap-3 rounded-md border border-line bg-sand p-5"
      >
        <h1 className="font-serif text-2xl">{title}</h1>
        <p className="text-[13px] text-ink-muted">{intro}</p>
        {children}
      </form>
      <div className="mt-4 text-center text-[13px]">{footer}</div>
    </div>
  );
}
