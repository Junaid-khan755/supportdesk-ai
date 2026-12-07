import { useState } from "react";
import type { Page } from "./types";
import { sampleTickets } from "./data/sampleTickets";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import TicketTable from "./components/ticketTable";

function App() {
  // State: remembers which page is currently shown
  const [activePage, setActivePage] = useState<Page>("Dashboard");

  // Calculate statistics from the sample data
  const totalTickets = sampleTickets.length;
  const openTickets = sampleTickets.filter((t) => t.status === "Open").length;
  const resolvedTickets = sampleTickets.filter((t) => t.status === "Resolved").length;

  return (
    <div className="app">
      <Sidebar activePage={activePage} onSelect={setActivePage} />

      <div className="main">
        <Header />

        <main className="content">
          {activePage === "Dashboard" && (
            <>
              <section className="stats-grid">
                <StatCard title="Total Tickets" value={totalTickets} />
                <StatCard title="Open Tickets" value={openTickets} />
                <StatCard title="Resolved" value={resolvedTickets} />
              </section>

              <section className="card">
                <h2>Recent Tickets</h2>
                <TicketTable tickets={sampleTickets} />
              </section>
            </>
          )}

          {activePage === "Tickets" && (
            <section className="card">
              <h2>All Tickets</h2>
              <TicketTable tickets={sampleTickets} />
            </section>
          )}

          {activePage === "Settings" && (
            <section className="card">
              <h2>Settings</h2>
              <p>Settings will go here.</p>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;