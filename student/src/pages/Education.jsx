import { useState, useEffect } from "react";
import "./Education.css";
import {
  create as createEducation,
  list as listEducations,
  update as updateEducation,
  remove as removeEducation
} from "./api-education.js";

function Education() {

  const jwt = sessionStorage.getItem("jwt")
    ? JSON.parse(sessionStorage.getItem("jwt"))
    : null;
  const isAdmin = jwt && jwt.user && jwt.user.role === "admin";

  const [featuredEducation] = useState({
    title: "Diploma",
    firstname: "amir",
    lastname: "najafi",
    email: "amir@example.com",
    completion: "2026-06-30",
    description: "Completed high school focused on science."
  });

  const [education, setEducation] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    title: "",
    firstname: "",
    lastname: "",
    email: "",
    completion: "",
    description: ""
  });

  function resetForm() {
    setEditingId(null);
    setForm({
      title: "",
      firstname: "",
      lastname: "",
      email: "",
      completion: "",
      description: ""
    });
  }


  useEffect(() => {
    loadEducation();
  }, []);

  async function loadEducation() {
    try {
      const data = await listEducations();

      if (data && data.error) {
        setMessage(data.error);
      } else if (Array.isArray(data)) {
        setEducation(data);
        setMessage("");
      } else {
        setMessage("Unexpected server response.");
      }
    } catch {
      setMessage("Backend not connected yet — form still works locally.");
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value
    });
  }

  
  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    if (!jwt || !jwt.token) {
      setMessage("You must be signed in as Admin.");
      return;
    }

    try {
      if (editingId !== null) {
        const data = await updateEducation(
          { educationId: editingId },
          { t: jwt.token },
          form
        );

        if (data && data.error) {
          setMessage(data.error);
        } else {
          alert("Education updated successfully!");
          resetForm();
          await loadEducation();
        }
      } else {
        const data = await createEducation(form, { t: jwt.token });

        if (data && data.error) {
          setMessage(data.error);
        } else {
          alert("Education saved successfully!");
          resetForm();
          await loadEducation();
        }
      }
    } catch {
      setMessage("Failed to save education. Check backend server.");
    }
  }

  // EDIT
  function handleEdit(item) {
    setEditingId(item._id);
    setForm({
      title: item.title || "",
      firstname: item.firstname || "",
      lastname: item.lastname || "",
      email: item.email || "",
      completion: item.completion || "",
      description: item.description || ""
    });
    setMessage("");
  }

 
  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this education record?")) {
      return;
    }

    try {
      const data = await removeEducation(
        { educationId: id },
        { t: jwt.token }
      );

      if (data && data.error) {
        setMessage(data.error);
      } else {
        setEducation((prev) => prev.filter((item) => item._id !== id));

        if (editingId === id) {
          resetForm();
        }

        setMessage("");
      }
    } catch {
      setMessage("Failed to delete education.");
    }
  }

  function handleCancelEdit() {
    resetForm();
    setMessage("");
  }

  return (
    <section className="contact">
      <h1>Education</h1>

      {message && <p className="error-message">{message}</p>}

     
      {isAdmin && (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            required
          />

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
          />

          <input
            type="text"
            name="completion"
            placeholder="Completion Date"
            value={form.completion}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <button type="submit" style={{ marginRight: "10px" }}>
            {editingId !== null ? "Update Education" : "Add Education"}
          </button>

          {editingId !== null && (
            <button type="button" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
        </form>
      )}

      <div className="education-list">
        <h2>Featured Education</h2>
        <div className="contact-item">
          <p>
            <strong>
              {featuredEducation.title} - {featuredEducation.firstname}{" "}
              {featuredEducation.lastname}
            </strong>
            {" — "}
            {featuredEducation.email}
          </p>
          <p>{featuredEducation.completion}</p>
          <p>{featuredEducation.description}</p>
        </div>
      </div>

      
      <div className="education-list">
        <h2>Saved Education</h2>

        {education.length === 0 ? (
          <p>No education details saved yet.</p>
        ) : (
          education.map((item) => (
            <div key={item._id} className="contact-item">
              <p>
                <strong>
                  {item.title} - {item.firstname} {item.lastname}
                </strong>
                {" — "}
                {item.email}
              </p>

              <p>{item.completion}</p>
              <p>{item.description}</p>

             
              {isAdmin && (
                <>
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    style={{ marginRight: "10px" }}
                  >
                    Edit
                  </button>

                  <button type="button" onClick={() => handleDelete(item._id)}>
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

export default Education;
