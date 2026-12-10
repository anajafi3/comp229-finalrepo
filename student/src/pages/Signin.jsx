
import { useState } from "react";
import "./Signin.css";
import { useNavigate } from "react-router-dom";
import { signin } from '../lib/api-auth.js';

function Signin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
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

    
    signin(form)
    .then((data) => {
      if (data && data.error) {
        setMessage(data.error);
      } else {
              sessionStorage.setItem("jwt", JSON.stringify(data));
        alert("User signed in successfully!");
          setForm({
      email: "",
      password: ""
      
      
    });
        window.location.href = "/"; 
      }
    })
    .catch((err) => {
      setMessage("Failed to connect to server.");
    });

  }

   
  
  return (
    <section className="signin">

      <h1>Sign In</h1>

      <form onSubmit={handleSubmit}>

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
          placeholder="Enter your password"
          value={form .password}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Sign In
        </button>

      </form>

      {message && (
        <p className="signin-message">{message}</p>
      )}

    </section>
  );
}

export default Signin;
