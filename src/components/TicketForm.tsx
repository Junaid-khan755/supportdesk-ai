import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";

interface TicketFormProps {
  mode: "create" | "edit";
  initialCustomerName: string;
  initialSubject: string;
  onSubmit: (customerName: string, subject: string) => void;
  onCancel: () => void;
}

function TicketForm({
  mode,
  initialCustomerName,
  initialSubject,
  onSubmit,
  onCancel,
}: TicketFormProps) {

  const [customerName, setCustomerName] = useState(initialCustomerName);
  const [subject, setSubject] = useState(initialSubject);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.name === "customer") {
      setCustomerName(e.target.value);
    } else {
      setSubject(e.target.value);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!customerName.trim() || !subject.trim()) {
      return;
    }

    onSubmit(customerName.trim(), subject.trim());
  };

  return (
    <form className="ticket-form" onSubmit={handleSubmit}>

      <div className="form-group">
        <label htmlFor="customer">Customer Name</label>
        <input
          id="customer"
          type="text"
          name="customer"
          placeholder="Enter customer name"
          value={customerName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="subject">Ticket Subject</label>
        <input
          id="subject"
          type="text"
          name="subject"
          placeholder="Enter ticket subject"
          value={subject}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn-cancel"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button type="submit" className="btn-submit">
          {mode === "create" ? "Create Ticket" : "Save Changes"}
        </button>
      </div>

    </form>
  );
}

export default TicketForm;