export function VerifiedBadge({ label }: { label: string }) {
  return (
    <p className="inline-flex items-center gap-2 self-start rounded-full bg-success-bg px-3 py-1.5 text-xs font-semibold text-success">
      <span
        aria-hidden="true"
        className="flex size-4 items-center justify-center rounded-full bg-brand text-[10px] text-white"
      >
        ✓
      </span>
      {label}
    </p>
  );
}
