import React from "react";

function ContactItem({ contact, deleteContact }) {
  return (
    <li className="contact-item">
      <span>{contact.name} - {contact.phone}</span>
      <div className="contact-actions">
        <button
          className="delete-btn"
          onClick={() => deleteContact(contact.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default ContactItem;
