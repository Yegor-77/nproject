
import { useDispatch, useSelector } from "react-redux";

import { deleteContact } from "../../redux/contactsSlice";
import "./ContactList.css";

function ContactList() {
  const dispatch = useDispatch();

  const contacts = useSelector((state) => state.contacts);
  const filter = useSelector((state) => state.filter);

  const visibleContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <ul className="contact-list">
      {visibleContacts.length === 0 ? (
        <p>No contacts found</p>
      ) : (
        visibleContacts.map((contact) => (
          <li className="contact-item" key={contact.id}>
            <span>
              {contact.name}: {contact.number}
            </span>

            <button
              type="button"
              onClick={() => dispatch(deleteContact(contact.id))}
            >
              Delete
            </button>
          </li>
        ))
      )}
    </ul>
  );
}

export default ContactList;
