// Filename: Navbar.jsx
// Student Name: [Joseph Giunta]
// StudentID: [301421797]
// Date: [09/15/2025]

import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="navbar">
    <div className="brand">
        <img src="/logo.jpg" alt="Logo" className="logo-img" />
    </div>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/about">About Me</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  )
}

export default Navbar
