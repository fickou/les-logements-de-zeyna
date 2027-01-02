export function Failure({ message, retry }: { message: string; retry: () => void }) {
  return (
    <div role="alert" className="rounded-lg border border-line bg-subtle p-6 text-center">
      <p className="text-sm">{message}</p>
      <button type="button" onClick={retry} className="mt-3 text-[13px] font-semibold underline">
        Réessayer
      </button>
    </div>
  );
}
