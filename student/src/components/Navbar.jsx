import { Link } from "react-router-dom";
import { signout } from "../lib/api-auth.js";

function Navbar() {
  const isSignedIn = Boolean(sessionStorage.getItem("jwt"));

  function handleSignout() {
    signout()
      .then(() => {
        sessionStorage.removeItem("jwt");
        alert("User signed out successfully!");
        window.location.href = "/";
      })
      .catch((err) => {
        console.log(err);
      });
  }

  return (
    <nav className="navbar">
      <img src="/assets/images/portfolio logo.png" alt="Logo" className="logo" />

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Me</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/education">Education</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/contact">Contact Me</Link></li>

        {!isSignedIn ? (
          <>
            <li><Link to="/signin">Sign In</Link></li>
            <li><Link to="/signup">Sign Up</Link></li>
          </>
        ) : (
          <li>
            <button type="button" onClick={handleSignout}>
              Sign Out
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
