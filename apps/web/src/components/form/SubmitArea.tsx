/** Message d’échec et bouton d’envoi, communs aux formulaires. */
export function SubmitArea({
  label,
  pending,
  failure,
}: {
  label: string;
  pending: boolean;
  failure?: string;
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
        className="min-h-11 rounded-md bg-brand text-[13px] font-semibold text-white disabled:opacity-60"
      >
        {pending ? 'Envoi en cours…' : label}
      </button>
    </>
  );
}
