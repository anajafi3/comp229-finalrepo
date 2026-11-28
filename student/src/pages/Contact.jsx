
import { useState, useEffect } from "react";
import "./Contact.css";

import {
  create as createContact,
  list as listContacts,
  update as updateContact,
  remove as removeContact
} from "./api-contact.js";

function Contact() {

 
  const jwt = sessionStorage.getItem("jwt")
    ? JSON.parse(sessionStorage.getItem("jwt"))
    : null;
  const isAdmin = jwt && jwt.user && jwt.user.role === "admin";


  

  const [contacts, setContacts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: ""
  });


  function resetForm() {
    setEditingId(null);

    setForm({
      firstname: "",
      lastname: "",
      email: ""
    });
  }

  useEffect(() => {
    loadContacts();
  }, []);

  async function loadContacts() {
    try {
      const data = await listContacts();

      if (data && data.error) {
        setMessage(data.error);
      } else if (Array.isArray(data)) {
        setContacts(data);
        setMessage("");
      } else {
        setMessage("Unexpected server response.");
      }
    } catch (err) {
      console.error("Load contacts error:", err);
      setMessage("Failed to load contacts.");
    }
  }

  // HANDLE FORM INPUTS
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value
    }));
  }

  // CREATE & UPDATE
  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    if (!isAdmin) {
      setMessage("You must be signed in as Admin.");
      return;
    }

    try {
      if (editingId !== null) {

        // UPDATE CONTACT
        const data = await updateContact(
          { contactId: editingId },
          { t: jwt.token },
          form
        );

        if (data && data.error) {
          setMessage(data.error);
        } else {
          alert("Contact updated successfully!");
          resetForm();
          await loadContacts();
        }

      } else {

        const data = await createContact(
          form,
          { t: jwt.token }
        );

        if (data && data.error) {
          setMessage(data.error);
        } else {
          alert("Contact saved successfully!");
          resetForm();
          await loadContacts();
        }
      }

    } catch (err) {
      console.error("Save contact error:", err);
      setMessage("Failed to save contact. Check backend server.");
    }
  }

  // EDIT CONTACT
  function handleEdit(item) {
    setEditingId(item._id);

    setForm({
      firstname: item.firstname || "",
      lastname: item.lastname || "",
      email: item.email || ""
    });

    setMessage("");
  }

  // DELETE CONTACT
  async function handleDelete(id) {

    if (!isAdmin) {
      setMessage("You must be signed in as Admin.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this contact?")) {
      return;
    }

    try {
      const data = await removeContact(
        { contactId: id },
        { t: jwt.token }
      );

      if (data && data.error) {
        setMessage(data.error);
      } else {
        setContacts((prevContacts) =>
          prevContacts.filter((item) => item._id !== id)
        );

        if (editingId === id) {
          resetForm();
        }

        setMessage("");
      }

    } catch (err) {
      console.error("Delete contact error:", err);
      setMessage("Failed to delete contact.");
    }
  }

  // CANCEL EDIT
  function handleCancelEdit() {
    resetForm();
    setMessage("");
  }

  return (
    <section className="contact">

      <h1>Contact Me</h1>

      {message && (
        <p className="error-message">{message}</p>
      )}

      
      {isAdmin && (
        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="firstname"
            placeholder="First Name"
            value={form.firstname}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="lastname"
            placeholder="Last Name"
            value={form.lastname}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editingId !== null ? "Update Contact" : "Add Contact"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={handleCancelEdit}
            >
              Cancel
            </button>
          )}

        </form>
      )}

      {/* DISPLAY SAVED CONTACTS */}
      <div className="contact-list">

        <h2>Saved Contacts</h2>

        {contacts.length === 0 ? (
          <p>No contacts saved yet.</p>
        ) : (

          contacts.map((item) => (
            <div key={item._id} className="contact-item">

              <p>
                <strong>
                  {item.firstname} {item.lastname}
                </strong>
                {" — "}
                {item.email}
              </p>

              {isAdmin && (
                <>
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    style={{ marginRight: "10px" }}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </>
              )}

            </div>
          ))

        )}

      </div>

    </section>
  );
}

export default Contact;
