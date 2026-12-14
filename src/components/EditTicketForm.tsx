import { useState } from "react";

// interface editFormProps{
//     handleSubmit: ()=> void;
//     handleChange: () => void;
// }

function EditTicketForm(){

    const [customerName, setCustomerName] = useState("");
    const [ subject, setSubject ] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        if(e.target.name === "customer"){
            setCustomerName(e.target.value);
        }else{
            setSubject(e.target.value)
        }
    }

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) =>{
        e.preventDefault();
        

    }

    return( <>
        <form onSubmit={handleSubmit}>
            <label>Customer Name</label><br />
            <input type="text" name="customer" value={customerName} onChange={handleChange}/><br />
            <label>Subject</label>
            <input type="text" name="subject" value={subject} onChange={handleChange} />
            <button className="form-btn" type="submit">Submit</button>

        </form>
    
    
    </>)
}

export default EditTicketForm;