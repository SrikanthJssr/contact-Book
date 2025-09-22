import React from "react";
import ContactItem from "./ContactItem";

function ContactList({ contacts, deleteContact }) {
  return (
    <ul className="contact-list">
      {contacts.length === 0 ? (
        <p>No contacts found</p>
      ) : (
        contacts.map((contact) => (
          <ContactItem
            key={contact.id}
            contact={contact}
            deleteContact={deleteContact}
          />
        ))
      )}
    </ul>
  );
}

export default ContactList;
