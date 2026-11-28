
import { useState } from "react";
import "./Signup.css";
import { create } from '../user/api-user.js';

function Signup() {

 
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

 
  const [message, setMessage] = useState("");

  
  function handleChange(event) {

    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

 
  function handleSubmit(event) {

    event.preventDefault();

    
    create(form)
    .then((data) => {
      if (data && data.error) {
        setMessage(data.error);
      } else {
        alert("User created successfully!");
          setForm({
      name: "",
      email: "",
      password: ""
      
      
    });
        
      }
    })
    .catch((err) => {
      setMessage("Failed to connect to server.");
    });



   
  
  }

 
  return (
    <section className="signup">

      <h1>Create an Account</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Create a password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Sign Up
        </button>

      </form>

      {message && (
        <p className="signup-message">{message}</p>
      )}

    </section>
  );
}

export default Signup;
