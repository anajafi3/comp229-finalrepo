
import { useState, useEffect } from "react";
import "./Projects.css";

import {
  create as createProject,
  list as listProjects,
  update as updateProject,
  remove as removeProject
} from "./api-project.js";

import projectImage1 from "../assets/images/229 project 1.png";
import projectImage2 from "../assets/images/229 project 2.png";
import projectImage3 from "../assets/images/229 project 3.png";

function Projects() {

  // GET JWT TOKEN
  const jwt = sessionStorage.getItem("jwt")
    ? JSON.parse(sessionStorage.getItem("jwt"))
    : null;
  const isAdmin = jwt && jwt.user && jwt.user.role === "admin";


  // FEATURED PROJECTS
  const [featuredProjects] = useState([
    {
      title: "bmi calculator",
      firstname: "Amir",
      lastname: "Najafi",
      email: "amir@example.com",
      completion: "2026-02-01",
      description: "A simple BMI calculator built with HTML, CSS, and JavaScript.",
      image: projectImage1
    },
    {
      title: "simple game",
      firstname: "Amir",
      lastname: "Najafi",
      email: "amir@example.com",
      completion: "2026-03-15",
      description: "A simple game built with HTML, CSS, and JavaScript.",
      image: projectImage2
    },
    {
      title: "simple calculator",
      firstname: "Amir",
      lastname: "Najafi",
      email: "amir@example.com",
      completion: "2026-04-30",
      description: "A simple calculator built with HTML, CSS, and JavaScript.",
      image: projectImage3
    }
  ]);

  const [savedProjects, setSavedProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    title: "",
    firstname: "",
    lastname: "",
    email: "",
    completion: "",
    description: "",
    image: ""
  });

  // LOAD PROJECTS
  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    try {
      const data = await listProjects();

      if (data && data.error) {
        setMessage(data.error);
      } else if (Array.isArray(data)) {
        setSavedProjects(data);
        setMessage("");
      } else {
        setMessage("Unexpected server response.");
      }
    } catch (err) {
      console.error("Load projects error:", err);
      setMessage("Failed to load projects.");
    }
  }

  // HANDLE FORM INPUTS
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value
    }));
  }

  // CREATE & UPDATE
  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (!isAdmin) {
      setMessage("You must be signed in as Admin.");
      return;
    }

    try {
      if (editingId !== null) {

        // UPDATE PROJECT
        const data = await updateProject(
          { projectId: editingId },
          { t: jwt.token },
          form
        );

        if (data && data.error) {
          setMessage(data.error);
        } else {
          alert("Project updated successfully!");
          handleCancelEdit();
          await loadProjects();
        }

      } else {

        // CREATE PROJECT
        const data = await createProject(
          form,
          { t: jwt.token }
        );

        if (data && data.error) {
          setMessage(data.error);
        } else {
          alert("Project saved successfully!");
          handleCancelEdit();
          await loadProjects();
        }
      }

    } catch (err) {
      console.error("Save project error:", err);
      setMessage("Failed to save project. Check backend server.");
    }
  }

  // EDIT PROJECT
  function handleEdit(item) {
    setEditingId(item._id);

    setForm({
      title: item.title || "",
      firstname: item.firstname || "",
      lastname: item.lastname || "",
      email: item.email || "",
      completion: item.completion
        ? item.completion.split("T")[0]
        : "",
      description: item.description || "",
      image: item.image || ""
    });

    setMessage("");
  }

  // DELETE PROJECT
  async function handleDelete(id) {

    if (!isAdmin) {
      setMessage("You must be signed in as Admin.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this project record?")) {
      return;
    }

    try {
      const data = await removeProject(
        { projectId: id },
        { t: jwt.token }
      );

      if (data && data.error) {
        setMessage(data.error);
      } else {
        setSavedProjects((prevProjects) =>
          prevProjects.filter((item) => item._id !== id)
        );

        if (editingId === id) {
          handleCancelEdit();
        }

        setMessage("");
      }

    } catch (err) {
      console.error("Delete project error:", err);
      setMessage("Failed to delete project.");
    }
  }

  // CANCEL EDIT
  function handleCancelEdit() {
    setEditingId(null);

    setForm({
      title: "",
      firstname: "",
      lastname: "",
      email: "",
      completion: "",
      description: "",
      image: ""
    });

    setMessage("");
  }

  return (
    <section className="projects">

      <h1>Projects</h1>

      {message && (
        <p className="error-message">{message}</p>
      )}

      {/* ADMIN FORM */}
      {isAdmin && (
        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="title"
            placeholder="Project Title"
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
            required
          />

          <input
            type="date"
            name="completion"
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

          <button type="submit">
            {editingId !== null ? "Update Project" : "Add Project"}
          </button>

          {editingId !== null && (
            <button type="button" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}

        </form>
      )}

      {/* FEATURED PROJECTS */}
      <div className="projects-list">

        <h2>Featured Projects</h2>

        {featuredProjects.map((project, index) => (
          <div className="project-item" key={index}>

            {project.image && (
              <img
                src={project.image}
                alt={project.title || "project preview"}
                style={{ width: "200px", height: "auto" }}
              />
            )}

            <h2>{project.title}</h2>
            <p>First Name: {project.firstname}</p>
            <p>Last Name: {project.lastname}</p>
            <p>Email: {project.email}</p>
            <p>Completion Date: {project.completion}</p>
            <p>Description: {project.description}</p>

          </div>
        ))}

      </div>

      {/* SAVED PROJECTS */}
      <div className="projects-list">

        <h2>Saved Projects</h2>

        {savedProjects.length === 0 ? (
          <p>No projects saved in database yet.</p>
        ) : (

          savedProjects.map((project) => (
            <div className="project-item" key={project._id}>

              <h2>{project.title}</h2>
              <p>First Name: {project.firstname}</p>
              <p>Last Name: {project.lastname}</p>
              <p>Email: {project.email}</p>

              <p>
                Completion Date:{" "}
                {project.completion
                  ? project.completion.split("T")[0]
                  : "N/A"}
              </p>

              <p>Description: {project.description}</p>

              {/* ADMIN CONTROLS */}
              {isAdmin && (
                <>
                  <button
                    type="button"
                    onClick={() => handleEdit(project)}
                    style={{ marginRight: "10px" }}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(project._id)}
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

export default Projects;
