export type TicketStatus = "Open" | "In Progress" | "Resolved";

export interface Ticket {
  id: number;
  customerName: string;
  subject: string;
  status: TicketStatus;
  date: string;
}