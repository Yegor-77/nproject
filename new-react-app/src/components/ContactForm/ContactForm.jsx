
import { useState } from "react";
import { useDispatch } from "react-redux";

import { addContact } from "../../redux/contactsSlice";
import "./ContactForm.css";

function ContactForm() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !number.trim()) {
      return;
    }

    dispatch(
      addContact({
        id: Date.now().toString(),
        name: name.trim(),
        number: number.trim(),
      })
    );

    setName("");
    setNumber("");
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
        />
      </label>

      <label>
        Number
        <input
          type="tel"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="Enter number"
        />
      </label>

      <button type="submit">Add contact</button>
    </form>
  );
}

export default ContactForm;
