import type { Ticket } from "../types";
import StatusBadge from "./StatusBadge";

interface TicketTableProps {
  tickets: Ticket[]; 
  handleDelete: (ticket: number) => void;
}

function TicketTable({ tickets, handleDelete }: TicketTableProps) {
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
            <td>
              <button onClick={()=> {
                const confirmed = window.confirm("Are you sure you want to delete this ticket?");

                if(confirmed){
                  handleDelete(ticket.id)
                }
                }
              }>Delete</button>
            </td>
            
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TicketTable;