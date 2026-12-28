/** Message d’échec et bouton d’envoi, communs aux formulaires. */
export function SubmitArea({
  label,
  pending,
  failure,
  className = 'md:self-start',
}: {
  label: string;
  pending: boolean;
  failure?: string;
  className?: string;
}) {
  return (
    <>
      {failure && (
        <p role="alert" className="rounded-md bg-error-bg p-3 text-xs text-error">
          {failure}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className={`min-h-[46px] rounded-md bg-brand px-[22px] text-[13px] font-semibold text-white disabled:opacity-60 ${className}`}
      >
        {pending ? 'Envoi en cours…' : label}
      </button>
    </>
  );
}
