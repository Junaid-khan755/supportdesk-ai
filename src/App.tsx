import { useState } from "react";
import { type Ticket, type Page } from "./types";
import { sampleTickets } from "./data/sampleTickets";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import TicketTable from "./components/TicketTable";
import TicketForm from "./components/TicketForm";


function App() {
  // State: remembers which page is currently shown
  const [activePage, setActivePage] = useState<Page>("Dashboard");
  const [tickets, setTickets] = useState<Ticket[]>(sampleTickets);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTicketId, setEditingTicketId] =
  useState<number | null>(null);

  // Calculate statistics from the sample data
  const totalTickets = tickets.length;
  const openTickets = tickets.filter((t) => t.status === "Open").length;
  const resolvedTickets = tickets.filter((t) => t.status === "Resolved").length;
  const inProgressTickets = tickets.filter((t) => t.status === "In Progress").length;

  const handleDelete = (t: number) => {
    // console.log(tickets)
    setTickets((prevTickets) => prevTickets.filter(ticket => ticket.id !== t))
  }

  const handleCreateTicket = (
  customerName: string,
  subject: string
) => {
  const newTicket: Ticket = {
    id: Date.now(),
    customerName,
    subject,
    status: "Open",
    date: new Date().toLocaleDateString(),
  };

  setTickets(prevTickets => [...prevTickets, newTicket]);

  closeForm();
};

  const handleCreateClick = () =>{
    setEditingTicketId(null);
    setIsFormOpen(true);
    
  }
  
  const editingTicket = tickets.find(
    ticket => ticket.id === editingTicketId 
  )
  const handleEditClick = (id: number) =>{
    setEditingTicketId(id);
    setIsFormOpen(true)
  } 

  const handleEditTicket = (customerName: string, subject: string) => {
    if (editingTicketId === null) return;

    setTickets(prevTickets =>
      prevTickets.map(ticket =>
        ticket.id === editingTicketId
          ? { ...ticket, customerName, subject }
          : ticket
      )
  );

  closeForm();
};
const closeForm = () => {
  setIsFormOpen(false);
  setEditingTicketId(null);
};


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
                
                <TicketTable tickets={filteredTickets} handleDelete={handleDelete} handleEditClick={handleEditClick}/>  
             
              </section>
            </>
          )}

          {activePage === "Tickets" && (<>
            <section className="card">
              <h2>All Tickets</h2>
             <TicketTable tickets={filteredTickets} handleDelete={handleDelete} handleEditClick={handleEditClick} />  
            </section>
            <button className="create-ticket-btn" onClick={handleCreateClick}>Create new Ticket</button>
            </>
          )}

          {activePage === "Settings" && (
            <section className="card">
              <h2>Settings</h2>
              <p>Settings will go here.</p>
              
            </section>
          )}
          {isFormOpen && (
  <div
    className="modal-overlay"
    onClick={closeForm}
  >
    <div
      className="modal-content"
      onClick={(e) => e.stopPropagation()}
    >

      <div className="modal-header">
        <div>
          <h2>
            {editingTicketId === null
              ? "Create New Ticket"
              : "Edit Ticket"}
          </h2>

          <p>
            {editingTicketId === null
              ? "Fill in the details to create a new support ticket."
              : "Update the information for this support ticket."}
          </p>
        </div>

        <button
          className="modal-close"
          onClick={closeForm}
          type="button"
          aria-label="Close modal"
        >
          &times;
        </button>
      </div>

      <TicketForm
        key={editingTicketId ?? "create"}
        mode={editingTicketId === null ? "create" : "edit"}
        initialCustomerName={editingTicket?.customerName ?? ""}
        initialSubject={editingTicket?.subject ?? ""}
        onSubmit={
          editingTicketId === null
            ? handleCreateTicket
            : handleEditTicket
        }
        onCancel={closeForm}
      />

    </div>
  </div>
)}
        </main>
      </div>
    </div>
  );
}

export default App;