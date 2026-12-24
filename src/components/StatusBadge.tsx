
import type { Status } from "../types";

const styles: Record<Status, string> = {
  Pending: "bg-status-pending border-status-pending-b",
  "In review": "bg-status-review border-status-review-b",
  Approved: "bg-status-approved border-status-approved-b",
  Completed: "bg-status-approved border-status-approved-b",
  Returned: "bg-status-returned border-status-returned-b",
  Rejected: "bg-status-rejected border-status-rejected-b",
};

interface StatusBadgeProps {
  status: Status;
  label?: string;
}

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full border px-3 py-0.5 text-xs font-semibold text-black ${styles[status]}`}
    >
      {label ?? status}
    </span>
  );
}
