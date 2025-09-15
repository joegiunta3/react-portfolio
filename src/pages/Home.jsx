// Filename: Home.jsx
// Student Name: [Joseph Giunta]
// StudentID: [301421797]
// Date: [09/15/2025]

import { Link } from "react-router-dom"

function Home() {
  return (
    <div className="page">
      <h1>Welcome to My Portfolio</h1>
      <p>Hello! Hi, my name is Joseph Giunta. I am currently studying software engineering at Centennial College.</p>
      <p><em>Mission Statement: I am passionate about learning and building applications.</em></p>
      <Link to="/about" className="btn">Learn More About Me</Link>
    </div>
  )
}

export default Home
