import React, { useEffect, useState } from "react";
import ContactList from "./components/ContactList";
import AddContact from "./components/AddContact";
import "./App.css";   // ✅ import CSS

function App() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/contacts")
      .then(res => res.json())
      .then(data => setContacts(data))
      .catch(err => console.error("Fetch error:", err));
  }, []);

  const AddContactHandler = async (contact) => {
    try {
      const res = await fetch("http://localhost:5000/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
      });
      const newContact = await res.json();
      setContacts([...contacts, newContact]);
    } catch (err) {
      console.error("Add contact error:", err);
    }
  };

  const deleteContact = async (id) => {
    try {
      await fetch(`http://localhost:5000/contacts/${id}`, {
        method: "DELETE",
      });
      setContacts(contacts.filter(c => c.id !== id));
    } catch (err) {
      console.error("Delete contact error:", err);
    }
  };

  return (
    <div className="app-container">
      <h1> Contact Book</h1>
      <AddContact addContact={AddContactHandler} />
      <ContactList contacts={contacts} deleteContact={deleteContact} />
    </div>
  );
}

export default App;
