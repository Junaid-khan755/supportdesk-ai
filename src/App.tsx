import { useState } from "react";
import { type Ticket, type Page } from "./types";
import { sampleTickets } from "./data/sampleTickets";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import TicketTable from "./components/TicketTable";
import CreateTicketForm from "./components/CreateTicketForm";


function App() {
  // State: remembers which page is currently shown
  const [activePage, setActivePage] = useState<Page>("Dashboard");
  const [tickets, setTickets] = useState<Ticket[]>(sampleTickets);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  // Calculate statistics from the sample data
  const totalTickets = tickets.length;
  const openTickets = tickets.filter((t) => t.status === "Open").length;
  const resolvedTickets = tickets.filter((t) => t.status === "Resolved").length;
  const inProgressTickets = tickets.filter((t) => t.status === "In Progress").length;

  const handleDelete = (t: number) => {
    // console.log(tickets)
    setTickets((prevTickets) => prevTickets.filter(ticket => ticket.id !== t))
  }

  const handleCreateTicket = (customerName: string, subject: string ) => {

    const newTicket: Ticket = {
       id: Date.now(),
       customerName: customerName,
       subject: subject,
       status: "Open",
       date: new Date().toLocaleDateString(),
    }
     setTickets((prevTickets) => [...prevTickets, newTicket]);
  }


  // Search 
  const handleSearchBtn = (searchData: string, status: string) => {
    setSearchTerm(searchData);
    setSelectedStatus(status)
  }

  // Seach filtering
  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch = ticket.customerName.toLowerCase().includes(searchTerm.toLowerCase()) 
        ||   ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) 

    const matchesStatus = selectedStatus === "" || ticket.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  

 
  return (
    <div className="app">
      <Sidebar activePage={activePage} onSelect={setActivePage} />

      <div className="main">
        <Header handleSearchBtn={handleSearchBtn}/>

        <main className="content">
          {activePage === "Dashboard" && (
            <>
              <section className="stats-grid">
                <StatCard title="Total Tickets" value={totalTickets} />
                <StatCard title="Open Tickets" value={openTickets} />
                <StatCard title ="In Progress" value={inProgressTickets} />
                <StatCard title="Resolved" value={resolvedTickets} />
              </section>

              <section className="card">
                <h2>Recent Tickets</h2>
                
                <TicketTable tickets={filteredTickets} handleDelete={handleDelete}/>  
             
              </section>
            </>
          )}

          {activePage === "Tickets" && (
            <section className="card">
              <h2>All Tickets</h2>
             <TicketTable tickets={filteredTickets} handleDelete={handleDelete}/>  
            </section>
          )}

          {activePage === "Settings" && (
            <section className="card">
              <h2>Settings</h2>
              <p>Settings will go here.</p>
              <CreateTicketForm onCreateTicket={handleCreateTicket} />
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;