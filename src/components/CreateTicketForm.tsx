import React, { useState } from "react";

interface CreateTicketFormProps{
    onCreateTicket: (customerName: string, subject: string) => void;
}

function CreateTicketForm({ onCreateTicket }: CreateTicketFormProps){

const [customerName, setCustomerName] = useState("");
const [subject, setSubject] = useState("");


const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    
    if(e.target.name === "customer"){
        setCustomerName(e.target.value);
    }else {
        setSubject(e.target.value);
    }
}

const handleFormSubmit = (e: React.SubmitEvent<HTMLFormElement>) =>{
    e.preventDefault();
    
    onCreateTicket(customerName, subject)
   
}

return (
    <div className="createTicket">
        <h2>Create a new Ticket </h2>
        
        <form onSubmit={handleFormSubmit}>
            <label style={{marginRight: "10px" }}>Customer Name:</label>
            <input type="text" name="customer" value={customerName} required={true} onChange={handleChange}  />

            <label style={{marginRight: "10px" }}>Subject:</label>
            <input type="text" name="subject" value={subject} required={true} onChange={handleChange}  />

            <button className="form-btn" type="submit" >Submit</button>
        </form>
    </div>
)

}

export default CreateTicketForm;