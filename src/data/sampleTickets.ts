import type { Ticket } from "../types";

export const sampleTickets: Ticket[] = [
  { id: 1, customerName: "Aisha Khan", subject: "Cannot reset password", status: "Open", date: "2026-12-05" },
  { id: 2, customerName: "Rahul Mehta", subject: "Invoice shows wrong amount", status: "In Progress", date: "2026-12-05" },
  { id: 3, customerName: "Sara Lopez", subject: "Feature request: dark mode", status: "Resolved", date: "2026-12-04" },
  { id: 4, customerName: "David Chen", subject: "Login page not loading", status: "Open", date: "2026-12-04" },
  { id: 5, customerName: "Priya Nair", subject: "Need to change email address", status: "Resolved", date: "2026-12-03" },
  { id: 6, customerName: "Omar Ali", subject: "Export to CSV is broken", status: "In Progress", date: "2026-12-02" },
  { id: 7, customerName: "Omar Ali 2", subject: "Export to CSV is broken", status: "Open", date: "2026-12-02" },
];