import type { TicketStatus } from "../types";

interface StatusBadgeProps {
  status: TicketStatus;
}

function StatusBadge({ status }: StatusBadgeProps) {
  // "In Progress" becomes "in-progress" for the CSS class name
  const className = `badge badge-${status.toLowerCase().replace(" ", "-")}`;

  return <span className={className}>{status}</span>;
}

export default StatusBadge;