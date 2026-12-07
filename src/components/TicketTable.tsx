import type { Ticket } from "../types";
import StatusBadge from "./statusBadge";

interface TicketTableProps {
  tickets: Ticket[];
}

function TicketTable({ tickets }: TicketTableProps) {
  return (
    <table className="ticket-table">
      <thead>
        <tr>
          <th>Customer</th>
          <th>Subject</th>
          <th>Status</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {tickets.map((ticket) => (
          <tr key={ticket.id}>
            <td>{ticket.customerName}</td>
            <td>{ticket.subject}</td>
            <td>
              <StatusBadge status={ticket.status} />
            </td>
            <td>{ticket.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TicketTable;