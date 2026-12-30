import { toneClass, visitStatus } from '../features/student/status';
import type { VisitStatus } from '../features/student/visits';

export function VisitBadge({ status }: { status: VisitStatus }) {
  const { label, tone } = visitStatus[status];
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${toneClass[tone]}`}>
      {label}
    </span>
  );
}
