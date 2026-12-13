export type TicketStatus = "Open" | "In Progress" | "Resolved";

export type Page = "Dashboard" | "Tickets" | "Settings";

export interface Ticket {
    id: number;
    customerName: string;
    subject: string;
    status: TicketStatus;
    date: string;
}

